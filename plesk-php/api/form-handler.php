<?php
/**
 * Boldfix Handyman Services — PHP SMTP Form Handler (for Plesk plans WITHOUT Node.js)
 *
 * Handles:
 *   POST /api/contact    (or /api/form-handler.php?type=contact)
 *   POST /api/enquiries  (or /api/form-handler.php?type=enquiries)
 *
 * Security safeguards:
 *   - No secrets in public code; reads SMTP credentials from environment variables
 *     or a private config file stored outside httpdocs.
 *   - Hidden honeypot field ('website') rejection.
 *   - Per-IP file-based rate limiting with flock().
 *   - Strict Ethiopian phone & field validation.
 *   - CRLF header injection protection on all email headers.
 *   - Never returns success unless SMTP accepts the message.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

// Load external config from OUTSIDE httpdocs (adjust path if your Plesk vhost differs).
$config = [];
$candidatePaths = array_filter([
    getenv('BOLDFIX_SMTP_CONFIG') ?: '',
    dirname(__DIR__, 2) . '/private/boldfix-smtp-config.php',
    dirname(__DIR__, 3) . '/private/boldfix-smtp-config.php',
]);

foreach ($candidatePaths as $path) {
    if (is_file($path) && is_readable($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            $config = $loaded;
            break;
        }
    }
}

$cfg = [
    'smtp_host'             => (string) ($config['smtp_host'] ?? getenv('BOLDFIX_SMTP_HOST') ?: ''),
    'smtp_port'             => (int) ($config['smtp_port'] ?? getenv('BOLDFIX_SMTP_PORT') ?: 465),
    'smtp_encryption'       => strtolower((string) ($config['smtp_encryption'] ?? getenv('BOLDFIX_SMTP_ENCRYPTION') ?: 'ssl')),
    'smtp_username'         => (string) ($config['smtp_username'] ?? getenv('BOLDFIX_SMTP_USER') ?: ''),
    'smtp_password'         => (string) ($config['smtp_password'] ?? getenv('BOLDFIX_SMTP_PASS') ?: ''),
    'mail_from'             => (string) ($config['mail_from'] ?? getenv('BOLDFIX_MAIL_FROM') ?: ''),
    'mail_from_name'        => (string) ($config['mail_from_name'] ?? 'Boldfix Website'),
    'mail_to'               => (string) ($config['mail_to'] ?? getenv('BOLDFIX_MAIL_TO') ?: ''),
    'allowed_origins'       => is_array($config['allowed_origins'] ?? null)
        ? $config['allowed_origins']
        : ['https://boldfix.et', 'https://www.boldfix.et'],
    'rate_limit_max'        => (int) ($config['rate_limit_max'] ?? 5),
    'rate_limit_window_sec' => (int) ($config['rate_limit_window_sec'] ?? 600),
    'rate_limit_dir'        => (string) ($config['rate_limit_dir'] ?? (sys_get_temp_dir() . '/boldfix_rl')),
];

function respond_json(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond_json(405, ['error' => 'Method not allowed.']);
}

// Check Origin header when provided (same-origin requests)
$origin = trim((string) ($_SERVER['HTTP_ORIGIN'] ?? ''));
if ($origin !== '' && !in_array($origin, $cfg['allowed_origins'], true)) {
    respond_json(403, ['error' => 'Origin not permitted.']);
}

// Determine endpoint type
$requestPath = parse_url((string) ($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH) ?: '';
$type = (string) ($_GET['type'] ?? '');
if ($type === '') {
    if (preg_match('#/api/enquiries/?$#', $requestPath)) {
        $type = 'enquiries';
    } elseif (preg_match('#/api/contact/?$#', $requestPath)) {
        $type = 'contact';
    }
}
if ($type !== 'contact' && $type !== 'enquiries') {
    respond_json(404, ['error' => 'API endpoint not found.']);
}

// Reject oversized payloads (5 MB max to accommodate up to 4 compressed photos on booking)
$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 5 * 1024 * 1024) {
    respond_json(413, ['error' => 'Request payload is too large. Please upload fewer or smaller photos.']);
}

$rawBody = file_get_contents('php://input') ?: '';
$body = json_decode($rawBody, true);
if (!is_array($body)) {
    respond_json(400, ['error' => 'Invalid JSON request body.']);
}

// Honeypot check (hidden 'website' field)
$honeypot = trim((string) ($body['website'] ?? ''));
if ($honeypot !== '') {
    respond_json(400, ['error' => 'Submission could not be accepted.']);
}

// Per-IP rate limiting using flock()
function check_rate_limit(string $dir, string $scope, int $max, int $windowSec): array
{
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    $ip = trim((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
    $hash = hash('sha256', $scope . ':' . $ip);
    $file = rtrim($dir, '/\\') . '/rl_' . $hash . '.json';
    $now = time();

    $fp = @fopen($file, 'c+');
    if ($fp === false) {
        // Fail open only if filesystem temp dir is unusable, to avoid breaking legitimate traffic
        return ['allowed' => true, 'retryAfter' => 0];
    }

    flock($fp, LOCK_EX);
    $content = stream_get_contents($fp);
    $timestamps = [];
    if ($content !== false && $content !== '') {
        $decoded = json_decode($content, true);
        if (is_array($decoded)) {
            $timestamps = array_values(array_filter(
                $decoded,
                static fn($ts): bool => is_int($ts) && ($now - $ts) < $windowSec
            ));
        }
    }

    if (count($timestamps) >= $max) {
        $oldest = min($timestamps);
        $retryAfter = max(1, $windowSec - ($now - $oldest));
        flock($fp, LOCK_UN);
        fclose($fp);
        return ['allowed' => false, 'retryAfter' => $retryAfter];
    }

    $timestamps[] = $now;
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($timestamps));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);

    return ['allowed' => true, 'retryAfter' => 0];
}

$rl = check_rate_limit(
    $cfg['rate_limit_dir'],
    $type,
    $cfg['rate_limit_max'],
    $cfg['rate_limit_window_sec']
);
if (!$rl['allowed']) {
    header('Retry-After: ' . $rl['retryAfter']);
    respond_json(429, [
        'error' => 'Too many requests. Please wait a few minutes or contact us on WhatsApp or by phone.',
    ]);
}

function clean_header_value(string $value): string
{
    return trim(str_replace(["\r", "\n", "\0"], ' ', $value));
}

function clean_text(mixed $value, int $maxLen = 2000): string
{
    $str = trim((string) $value);
    $str = str_replace("\0", '', $str);
    return function_exists('mb_substr') ? mb_substr($str, 0, $maxLen, 'UTF-8') : substr($str, 0, $maxLen);
}

function is_valid_ethiopian_phone(string $raw): bool
{
    $digits = preg_replace('/[^\d+]/', '', trim($raw)) ?? '';
    return (bool) preg_match('/^(\+251|251|0)?(9|7)\d{8}$/', $digits);
}

function normalize_ethiopian_phone(string $raw): string
{
    $digits = preg_replace('/[^\d+]/', '', trim($raw)) ?? '';
    if (preg_match('/^0([97]\d{8})$/', $digits, $m)) {
        return '+251' . $m[1];
    }
    if (preg_match('/^251([97]\d{8})$/', $digits, $m)) {
        return '+251' . $m[1];
    }
    if (preg_match('/^([97]\d{8})$/', $digits, $m)) {
        return '+251' . $m[1];
    }
    return $digits;
}

function smtp_read_response($socket): array
{
    $lines = '';
    $code = 0;
    while (!feof($socket)) {
        $line = fgets($socket, 515);
        if ($line === false) {
            break;
        }
        $lines .= $line;
        if (strlen($line) >= 4 && $line[3] === ' ') {
            $code = (int) substr($line, 0, 3);
            break;
        }
    }
    return [$code, trim($lines)];
}

function smtp_command($socket, string $command, array $expectedCodes): string
{
    fwrite($socket, $command . "\r\n");
    [$code, $resp] = smtp_read_response($socket);
    if (!in_array($code, $expectedCodes, true)) {
        throw new RuntimeException('SMTP rejected command with code ' . $code);
    }
    return $resp;
}

function send_smtp_mail(array $cfg, string $subject, string $textBody, string $replyTo = ''): void
{
    if ($cfg['smtp_host'] === '' || $cfg['mail_from'] === '' || $cfg['mail_to'] === '') {
        throw new RuntimeException('SMTP configuration is incomplete.');
    }

    $transportHost = $cfg['smtp_encryption'] === 'ssl'
        ? 'ssl://' . $cfg['smtp_host']
        : $cfg['smtp_host'];

    $errno = 0;
    $errstr = '';
    $socket = @stream_socket_client(
        $transportHost . ':' . $cfg['smtp_port'],
        $errno,
        $errstr,
        12,
        STREAM_CLIENT_CONNECT
    );
    if (!$socket) {
        throw new RuntimeException('Unable to connect to SMTP server.');
    }

    stream_set_timeout($socket, 12);

    try {
        [$greetCode] = smtp_read_response($socket);
        if ($greetCode !== 220) {
            throw new RuntimeException('Unexpected SMTP greeting.');
        }

        $ehloHost = clean_header_value((string) ($_SERVER['SERVER_NAME'] ?? 'boldfix.et')) ?: 'boldfix.et';
        smtp_command($socket, 'EHLO ' . $ehloHost, [250]);

        if ($cfg['smtp_encryption'] === 'tls') {
            smtp_command($socket, 'STARTTLS', [220]);
            $cryptoOk = stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
            if ($cryptoOk !== true) {
                throw new RuntimeException('STARTTLS handshake failed.');
            }
            smtp_command($socket, 'EHLO ' . $ehloHost, [250]);
        }

        if ($cfg['smtp_username'] !== '' && $cfg['smtp_password'] !== '') {
            smtp_command($socket, 'AUTH LOGIN', [334]);
            smtp_command($socket, base64_encode($cfg['smtp_username']), [334]);
            smtp_command($socket, base64_encode($cfg['smtp_password']), [235]);
        }

        $fromAddr = clean_header_value($cfg['mail_from']);
        if (!filter_var($fromAddr, FILTER_VALIDATE_EMAIL)) {
            throw new RuntimeException('Invalid mail_from address.');
        }
        $recipients = array_values(array_filter(
            array_map(static fn($e): string => clean_header_value($e), explode(',', $cfg['mail_to'])),
            static fn($e): bool => (bool) filter_var($e, FILTER_VALIDATE_EMAIL)
        ));
        if (empty($recipients)) {
            throw new RuntimeException('No valid recipient email configured.');
        }

        smtp_command($socket, 'MAIL FROM:<' . $fromAddr . '>', [250]);
        foreach ($recipients as $rcpt) {
            smtp_command($socket, 'RCPT TO:<' . $rcpt . '>', [250, 251]);
        }
        smtp_command($socket, 'DATA', [354]);

        $safeSubject = '=?UTF-8?B?' . base64_encode(clean_header_value($subject)) . '?=';
        $safeFromName = '=?UTF-8?B?' . base64_encode(clean_header_value($cfg['mail_from_name'])) . '?=';

        $headers = [
            'From: ' . $safeFromName . ' <' . $fromAddr . '>',
            'To: ' . implode(', ', $recipients),
            'Subject: ' . $safeSubject,
            'Date: ' . date(DATE_RFC2822),
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: 8bit',
        ];
        if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
            $headers[] = 'Reply-To: ' . clean_header_value($replyTo);
        }

        // Dot-stuff body lines per RFC 5321
        $normalizedBody = preg_replace("/\r\n|\r|\n/", "\r\n", $textBody) ?? $textBody;
        $normalizedBody = preg_replace('/^\./m', '..', $normalizedBody) ?? $normalizedBody;

        $message = implode("\r\n", $headers) . "\r\n\r\n" . $normalizedBody . "\r\n.";
        smtp_command($socket, $message, [250]);
        @fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

// Handle /api/contact
if ($type === 'contact') {
    $name = clean_text($body['name'] ?? '', 120);
    $phone = clean_text($body['phone'] ?? '', 40);
    $email = clean_text($body['email'] ?? '', 160);
    $subject = clean_text($body['subject'] ?? 'General Enquiry', 160) ?: 'General Enquiry';
    $message = clean_text($body['message'] ?? '', 4000);

    if (strlen($name) < 2 || !is_valid_ethiopian_phone($phone) || strlen($message) < 5) {
        respond_json(400, [
            'error' => 'Please enter your name, a valid Ethiopian phone number (+251 / 09), and a message.',
        ]);
    }
    if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        respond_json(400, ['error' => 'Please enter a valid email address.']);
    }

    $normPhone = normalize_ethiopian_phone($phone);
    $lines = [
        'New Boldfix Contact Message',
        '---------------------------',
        'Name: ' . $name,
        'Phone: ' . $normPhone,
        'Email: ' . ($email !== '' ? $email : 'Not provided'),
        'Topic: ' . $subject,
        'Received: ' . gmdate('Y-m-d H:i:s') . ' UTC',
        '',
        'Message:',
        $message,
    ];

    try {
        send_smtp_mail($cfg, 'New Boldfix Contact Message: ' . $subject, implode("\n", $lines), $email);
    } catch (Throwable $e) {
        error_log('Boldfix PHP contact SMTP error: ' . $e->getMessage());
        respond_json(502, [
            'error' => 'We could not send your message right now. Please message us on WhatsApp or call us directly.',
        ]);
    }

    $contactId = 'bfx-' . bin2hex(random_bytes(4));
    respond_json(201, ['contact' => ['id' => $contactId], 'notified' => true]);
}

// Handle /api/enquiries
$customerName = clean_text($body['customerName'] ?? '', 120);
$phone = clean_text($body['phone'] ?? '', 40);
$email = clean_text($body['email'] ?? '', 160);
$city = clean_text($body['city'] ?? 'Addis Ababa', 80) ?: 'Addis Ababa';
$neighborhood = clean_text($body['neighborhood'] ?? '', 120);
$propertyType = clean_text($body['propertyType'] ?? '', 80);
$propertySize = clean_text($body['propertySize'] ?? '', 120);
$addressInstructions = clean_text($body['addressInstructions'] ?? '', 600);
$serviceType = clean_text($body['serviceType'] ?? 'individual', 60);
$description = clean_text($body['description'] ?? '', 4000);
$priority = clean_text($body['priority'] ?? 'Standard', 60);
$preferredDate = clean_text($body['preferredDate'] ?? '', 40);
$preferredTime = clean_text($body['preferredTime'] ?? '', 80);
$notes = clean_text($body['notes'] ?? '', 1000);

$selectedServices = [];
if (is_array($body['selectedServices'] ?? null)) {
    foreach (array_slice($body['selectedServices'], 0, 14) as $item) {
        if (!is_array($item)) {
            continue;
        }
        $title = clean_text($item['categoryTitle'] ?? $item['categorySlug'] ?? '', 120);
        $problem = clean_text($item['problem'] ?? '', 300);
        if ($title !== '') {
            $selectedServices[] = $problem !== '' ? "{$title} ({$problem})" : $title;
        }
    }
}

$fields = [];
if (strlen($customerName) < 2) {
    $fields['customerName'] = 'Please enter your full name.';
}
if (!is_valid_ethiopian_phone($phone)) {
    $fields['phone'] = 'Please enter a valid Ethiopian phone number (+251 / 09 / 07).';
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $fields['email'] = 'Please enter a valid email address.';
}
if ($neighborhood === '') {
    $fields['neighborhood'] = 'Please select or enter your neighborhood.';
}
if ($propertyType === '') {
    $fields['propertyType'] = 'Please select a property type.';
}
if (empty($selectedServices)) {
    $fields['selectedServices'] = 'Please select at least one service category.';
}
if (strlen($description) < 5) {
    $fields['description'] = 'Please briefly describe the task or issue.';
}

if (!empty($fields)) {
    respond_json(400, ['error' => 'Please correct the highlighted fields.', 'fields' => $fields]);
}

$photoCount = is_array($body['photos'] ?? null) ? min(4, count($body['photos'])) : 0;
$normPhone = normalize_ethiopian_phone($phone);
$referenceCode = 'BFX-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));

$lines = [
    'New Boldfix Booking Request: ' . $referenceCode,
    '----------------------------------------------',
    'Reference: ' . $referenceCode,
    'Customer: ' . $customerName,
    'Phone: ' . $normPhone,
    'Email: ' . ($email !== '' ? $email : 'Not provided'),
    'Location: ' . $neighborhood . ', ' . $city,
    'Property: ' . $propertyType . ($propertySize !== '' ? " ({$propertySize})" : ''),
    'Access / Address Note: ' . ($addressInstructions !== '' ? $addressInstructions : 'Not provided'),
    'Request Type: ' . $serviceType,
    'Priority: ' . $priority,
    'Preferred: ' . ($preferredDate !== '' ? $preferredDate : 'Flexible') . ' · ' . ($preferredTime !== '' ? $preferredTime : 'Any'),
    'Services: ' . implode(', ', $selectedServices),
    'Photos attached in form: ' . $photoCount . ($photoCount > 0 ? ' (request photos via WhatsApp if needed)' : ''),
    'Received: ' . gmdate('Y-m-d H:i:s') . ' UTC',
    '',
    'Description:',
    $description,
];
if ($notes !== '') {
    $lines[] = '';
    $lines[] = 'Additional Notes:';
    $lines[] = $notes;
}

try {
    send_smtp_mail($cfg, 'New Boldfix Booking Request: ' . $referenceCode, implode("\n", $lines), $email);
} catch (Throwable $e) {
    error_log('Boldfix PHP enquiry SMTP error: ' . $e->getMessage());
    respond_json(502, [
        'error' => 'We could not send your booking request right now. Please message us on WhatsApp or call us directly.',
    ]);
}

respond_json(201, ['enquiry' => ['referenceCode' => $referenceCode], 'notified' => true]);
