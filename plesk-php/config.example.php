<?php
/**
 * Boldfix private SMTP configuration template.
 *
 * IMPORTANT: Copy this file to a location OUTSIDE httpdocs (for example:
 *   /var/www/vhosts/boldfix.et/private/boldfix-smtp-config.php
 * ) and fill in your real SMTP credentials there.
 * NEVER place real passwords inside httpdocs or commit them to Git.
 */

return [
    // SMTP server settings (e.g., Plesk Mail, Gmail App Password, Brevo, Resend SMTP, Zoho)
    'smtp_host'       => getenv('BOLDFIX_SMTP_HOST') ?: 'mail.boldfix.et',
    'smtp_port'       => (int) (getenv('BOLDFIX_SMTP_PORT') ?: 465), // 465 (ssl) or 587 (tls)
    'smtp_encryption' => getenv('BOLDFIX_SMTP_ENCRYPTION') ?: 'ssl',  // 'ssl', 'tls', or 'none'
    'smtp_username'   => getenv('BOLDFIX_SMTP_USER') ?: '',
    'smtp_password'   => getenv('BOLDFIX_SMTP_PASS') ?: '',

    // Sender & recipient emails
    'mail_from'       => getenv('BOLDFIX_MAIL_FROM') ?: 'no-reply@boldfix.et',
    'mail_from_name'  => 'Boldfix Website',
    'mail_to'         => getenv('BOLDFIX_MAIL_TO') ?: 'boldfixhandy@gmail.com',

    // Allowed browser origins (keep exact canonical domains)
    'allowed_origins' => [
        'https://boldfix.et',
        'https://www.boldfix.et',
    ],

    // Rate limit per IP per form endpoint
    'rate_limit_max'        => 5,
    'rate_limit_window_sec' => 600, // 10 minutes

    // Optional private directory for rate-limit files (outside httpdocs recommended)
    'rate_limit_dir' => sys_get_temp_dir() . '/boldfix_rl',
];
