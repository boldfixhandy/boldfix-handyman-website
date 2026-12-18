<?php
/**
 * Plugin Name:       Boldfix Handyman Services
 * Plugin URI:        https://boldfix.et
 * Description:       Full Boldfix Handyman Services website, Ethiopian ETB quote request flow, Amharic/English experience, Before & After showcases, and WP Admin management.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      8.0
 * Author:            Boldfix Handyman Services
 * License:           GPL-2.0-or-later
 * Text Domain:       boldfix-handyman
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'BOLDFIX_PLUGIN_VERSION', '1.0.0' );
define( 'BOLDFIX_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'BOLDFIX_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

/**
 * Default Ethiopian site configuration seeded on plugin activation.
 */
function boldfix_get_default_configs() {
	return array(
		'business' => array(
			'companyName'              => 'Boldfix Handyman Services',
			'tagline'                  => 'One Call. The Bold Fix. — One trusted partner for everything your home needs.',
			'defaultCity'              => 'Addis Ababa',
			'phoneDisplay'             => '+251 94 471 5995',
			'whatsappNumber'           => '+251944715995',
			'whatsappDefaultMessage'   => 'Hello Boldfix Handyman Services, I would like to discuss a home maintenance request in Addis Ababa.',
			'email'                    => 'boldfixhandy@gmail.com',
			'officeAddress'            => 'Wesen Road, Lamberet, Addis Ababa 1000, Ethiopia (2RFF+VF)',
			'workingHours'             => 'Mon – Sat · 8:30 AM – 5:30 PM EAT (Africa/Addis_Ababa)',
			'googleBusinessProfileUrl' => 'https://www.google.com/maps/place/Boldfix+Handyman+Services/@9.024739,38.8236771,17z/data=!3m1!4b1!4m6!3m5!1s0xa7a76abfe4376241:0xee24ad5d0f41e3f8!8m2!3d9.024739!4d38.8236771',
			'smsProviderStatus'        => 'WordPress notifications enabled',
			'paymentInstructions'      => array(
				'telebirrLabel'      => 'Telebirr Merchant / Wallet',
				'telebirrAccount'    => 'Configured in Boldfix Admin Settings',
				'cbeBirrLabel'       => 'CBE Birr',
				'cbeBirrAccount'     => 'Configured in Boldfix Admin Settings',
				'bankTransferLabel'  => 'Commercial Bank / Local Bank Transfer',
				'bankAccountDetails' => 'Configured in Boldfix Admin Settings',
				'verificationNote'   => 'Submit your payment reference or contact Boldfix directly for verification.',
			),
		),
		'project_showcases' => array(
			array(
				'id'              => 'tv-mounting-addis',
				'titleEn'         => 'Flat-Screen TV Bracket Anchoring & Level Mounting',
				'titleAm'         => 'የግድግዳ ቲቪ ማቆሚያ ብረት እና ቲቪ በሚዛን መስቀል',
				'neighborhood'    => 'Addis Ababa',
				'city'            => 'Addis Ababa',
				'serviceCategory' => 'TV Mounting & Shelving',
				'summaryEn'       => 'Precision masonry drilling and heavy-duty VESA steel bracket anchoring followed by level flat-screen TV mounting above the media console.',
				'summaryAm'       => 'በግድግዳ ላይ ጠንካራ የቲቪ መስቀያ ብረት በልኬት ከተገጠመ በኋላ ቲቪው በውሃ ልክ (level) እና በንጽህና ተሰቅሏል።',
				'beforeImageUrl'  => '/src/assets/images/tv_bracket_clean.jpg',
				'afterImageUrl'   => '/src/assets/images/tv_mounting_finished_1797490301860.jpg',
				'completionDate'  => '',
			),
			array(
				'id'              => 'smart-lock-addis',
				'titleEn'         => 'Digital Keypad Smart Lock Installation',
				'titleAm'         => 'ዲጂታል ስማርት የበር ቁልፍ ገጠማ',
				'neighborhood'    => 'Addis Ababa',
				'city'            => 'Addis Ababa',
				'serviceCategory' => 'Smart Home Installation',
				'summaryEn'       => 'Internal circuit wiring, mortise alignment, and finished digital keypad & fingerprint lock setup on a solid wood entry door.',
				'summaryAm'       => 'የውስጥ ሽቦና ቦርድ ማስተካከያ፣ እንዲሁም ዘመናዊ የጣት አሻራ እና ቁጥር ስማርት ቁልፍ በእንጨት በር ላይ በጥንቃቄ ተገጥሟል።',
				'beforeImageUrl'  => '/assets/aistudio/photo_39_2026-12-17_00-04-15_fdb18ebd.jpg',
				'afterImageUrl'   => '/src/assets/images/boldfix_smartlock_enhanced_1797455524167.jpg',
				'completionDate'  => '',
			),
			array(
				'id'              => 'range-hood-addis',
				'titleEn'         => 'Kitchen Range Hood Wiring & Commissioning',
				'titleAm'         => 'የማዕድ ቤት የጭስ ማስወጫ (Range Hood) ገጠማ',
				'neighborhood'    => 'Addis Ababa',
				'city'            => 'Addis Ababa',
				'serviceCategory' => 'Kitchen & Bathroom Maintenance',
				'summaryEn'       => 'Wall mounting, filter latch calibration, electrical connection, and illuminated fan testing for a modern stainless kitchen hood.',
				'summaryAm'       => 'የግድግዳ መስቀያ፣ የማጣሪያ ማስተካከያ፣ የኤሌክትሪክ ግንኙነት እና የመብራትና የሞተር ሙከራ በማዕድ ቤት የጭስ ማስወጫ ላይ ተከናውኗል።',
				'beforeImageUrl'  => '/src/assets/images/boldfix_kitchen_hood_enhanced_1797455523829.jpg',
				'afterImageUrl'   => '/src/assets/images/boldfix_hero_enhanced_1797455522375.jpg',
				'completionDate'  => '',
			),
			array(
				'id'              => 'wall-art-mounting-addis',
				'titleEn'         => 'Precision Living Room Wall Mounting',
				'titleAm'         => 'የሳሎን ግድግዳ ስዕል በሚዛን መስቀል',
				'neighborhood'    => 'Addis Ababa',
				'city'            => 'Addis Ababa',
				'serviceCategory' => 'TV Mounting & Shelving',
				'summaryEn'       => 'Measured masonry anchoring and spirit-level alignment for living room wall artwork above seating with zero plaster mess.',
				'summaryAm'       => 'በልኬት እና በውሃ ልክ (level) የሳሎን ግድግዳ ስዕል በሶፋ በላይ በንጽህና እና በጥንካሬ ተሰቅሏል።',
				'beforeImageUrl'  => '/assets/aistudio/photo_17_2026-12-17_00-05-25_1f35fa4e.jpg',
				'afterImageUrl'   => '/assets/aistudio/photo_16_2026-12-17_00-05-25_16e95dcd.jpg',
				'completionDate'  => '',
			),
			array(
				'id'              => 'door-latch-cleanup-addis',
				'titleEn'         => 'Door Lock Machining & Clean Handover',
				'titleAm'         => 'የበር ቁልፍ ማስተካከያ እና የንጽህና ርክክብ',
				'neighborhood'    => 'Addis Ababa',
				'city'            => 'Addis Ababa',
				'serviceCategory' => 'Doors & Windows',
				'summaryEn'       => 'Precision latch plate mortising on a hardwood entry door followed by complete floor sweep and site cleanup.',
				'summaryAm'       => 'በእንጨት በር ላይ ትክክለኛ የቁልፍ መቀመጫ ስራ ተሰርቶ አካባቢው ሙሉ በሙሉ ጸድቶ ተረክቧል።',
				'beforeImageUrl'  => '/assets/aistudio/photo_17_2026-12-17_00-04-15_0033fd1c.jpg',
				'afterImageUrl'   => '/assets/aistudio/photo_16_2026-12-17_00-04-15_bcebe58a.jpg',
				'completionDate'  => '',
			),
			array(
				'id'              => 'office-repaint-addis',
				'titleEn'         => 'Office Wall Puttying, Smoothing & Full Repaint',
				'titleAm'         => 'የቢሮ ግድግዳ ልስን እና ሙሉ የቀለም እድሳት',
				'neighborhood'    => 'Addis Ababa',
				'city'            => 'Addis Ababa',
				'serviceCategory' => 'Painting & Finishing',
				'summaryEn'       => 'Putty filling of anchor marks and plaster cracks followed by two-coat interior repainting across an active commercial office.',
				'summaryAm'       => 'የግድግዳ ስንጥቆች እና የቆዩ ቀዳዳዎች በፑቲ ተሞልተው ለስለስ ያለ ሙሉ የቢሮ ቀለም እድሳት ተከናውኗል።',
				'beforeImageUrl'  => '/src/assets/images/office_wall_putty_1797489563603.jpg',
				'afterImageUrl'   => '/src/assets/images/office_painting_team_1797489565317.jpg',
				'completionDate'  => '',
			),
			array(
				'id'              => 'fluted-wall-cladding-addis',
				'titleEn'         => 'Fluted Timber Entrance Cladding & Glass Partition',
				'titleAm'         => 'የመግቢያ ግድግዳ የእንጨት ፓነል እና የመስታወት በር ስራ',
				'neighborhood'    => 'Addis Ababa',
				'city'            => 'Addis Ababa',
				'serviceCategory' => 'Property Improvement Projects',
				'summaryEn'       => 'Custom timber batten sub-framing transformed with vertical fluted wood slat paneling around a frameless commercial glass entry.',
				'summaryAm'       => 'የእንጨት መዋቅር ዝርጋታ በዘመናዊ የእንጨት ስላት (fluted) ግድግዳ ፓነል እና በመስታወት መግቢያ በር ተሸፍኖ ተጠናቋል።',
				'beforeImageUrl'  => '/src/assets/images/fluted_wall_framing_1797489589938.jpg',
				'afterImageUrl'   => '/src/assets/images/fluted_wall_finished_1797489593513.jpg',
				'completionDate'  => '',
			),
		),
		'reviews' => array(),
		'professionals' => array(),
	);
}

/**
 * Create MySQL tables and seed default configuration on activation.
 */
function boldfix_activate_plugin() {
	global $wpdb;
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';

	$charset_collate  = $wpdb->get_charset_collate();
	$enquiries_table  = $wpdb->prefix . 'boldfix_enquiries';
	$contacts_table   = $wpdb->prefix . 'boldfix_contacts';

	$sql_enquiries = "CREATE TABLE {$enquiries_table} (
		id BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
		reference_code VARCHAR(40) NOT NULL,
		customer_name VARCHAR(160) NOT NULL,
		phone VARCHAR(60) NOT NULL,
		email VARCHAR(160) DEFAULT '' NOT NULL,
		city VARCHAR(100) NOT NULL,
		neighborhood VARCHAR(120) NOT NULL,
		property_type VARCHAR(100) NOT NULL,
		property_size VARCHAR(100) DEFAULT '' NOT NULL,
		address_instructions TEXT NULL,
		service_type VARCHAR(60) NOT NULL,
		selected_services LONGTEXT NULL,
		description TEXT NOT NULL,
		priority VARCHAR(40) DEFAULT 'Standard' NOT NULL,
		preferred_date VARCHAR(60) DEFAULT '' NOT NULL,
		preferred_time VARCHAR(100) DEFAULT '' NOT NULL,
		notes TEXT NULL,
		photos LONGTEXT NULL,
		status VARCHAR(40) DEFAULT 'received' NOT NULL,
		assigned_professional_name VARCHAR(160) DEFAULT '' NOT NULL,
		created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
		PRIMARY KEY  (id),
		UNIQUE KEY reference_code (reference_code)
	) {$charset_collate};";

	$sql_contacts = "CREATE TABLE {$contacts_table} (
		id BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
		name VARCHAR(160) NOT NULL,
		phone VARCHAR(60) NOT NULL,
		email VARCHAR(160) DEFAULT '' NOT NULL,
		subject VARCHAR(200) DEFAULT '' NOT NULL,
		message TEXT NOT NULL,
		created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
		PRIMARY KEY  (id)
	) {$charset_collate};";

	dbDelta( $sql_enquiries );
	dbDelta( $sql_contacts );

	foreach ( boldfix_get_default_configs() as $key => $value ) {
		add_option( 'boldfix_config_' . $key, $value );
	}
}
register_activation_hook( __FILE__, 'boldfix_activate_plugin' );

/**
 * Load Vite manifest and enqueue CSS/JS assets with module support.
 */
function boldfix_enqueue_assets( $initial_route = '/' ) {
	$manifest_path = BOLDFIX_PLUGIN_DIR . 'dist/.vite/manifest.json';
	if ( ! file_exists( $manifest_path ) ) {
		$manifest_path = BOLDFIX_PLUGIN_DIR . 'dist/manifest.json';
	}

	if ( ! file_exists( $manifest_path ) ) {
		return;
	}

	$manifest = json_decode( file_get_contents( $manifest_path ), true );
	if ( ! is_array( $manifest ) || empty( $manifest['index.html'] ) ) {
		return;
	}

	$entry = $manifest['index.html'];

	wp_enqueue_style(
		'boldfix-google-fonts',
		'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Lora:ital,wght@0,400..700;1,400..600&family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Noto+Serif+Ethiopic:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
		array(),
		null
	);

	if ( ! empty( $entry['css'] ) && is_array( $entry['css'] ) ) {
		foreach ( $entry['css'] as $idx => $css_file ) {
			wp_enqueue_style(
				'boldfix-app-style-' . $idx,
				BOLDFIX_PLUGIN_URL . 'dist/' . ltrim( $css_file, '/' ),
				array( 'boldfix-google-fonts' ),
				BOLDFIX_PLUGIN_VERSION
			);
		}
	}

	if ( ! empty( $entry['file'] ) ) {
		wp_enqueue_script(
			'boldfix-app-script',
			BOLDFIX_PLUGIN_URL . 'dist/' . ltrim( $entry['file'], '/' ),
			array(),
			BOLDFIX_PLUGIN_VERSION,
			true
		);

		wp_localize_script(
			'boldfix-app-script',
			'__BOLDFIX_WP__',
			array(
				'mode'         => 'wordpress',
				'routing'      => 'hash',
				'assetBaseUrl' => BOLDFIX_PLUGIN_URL . 'dist/',
				'restBaseUrl'  => esc_url_raw( rest_url( 'boldfix/v1' ) ),
				'nonce'        => wp_create_nonce( 'wp_rest' ),
				'initialRoute' => $initial_route,
				'isWpAdmin'    => current_user_can( 'manage_options' ),
				'siteUrl'      => home_url( '/' ),
			)
		);
	}
}

/**
 * Ensure the built Vite JS bundle loads as type="module".
 */
function boldfix_script_loader_tag( $tag, $handle, $src ) {
	if ( 'boldfix-app-script' !== $handle ) {
		return $tag;
	}
	return '<script type="module" src="' . esc_url( $src ) . '" id="' . esc_attr( $handle ) . '-js"></script>' . "\n";
}
add_filter( 'script_loader_tag', 'boldfix_script_loader_tag', 10, 3 );

/**
 * Shortcode: [boldfix_handyman route="/"]
 */
function boldfix_handyman_shortcode( $atts ) {
	$atts = shortcode_atts(
		array(
			'route' => '/',
		),
		$atts,
		'boldfix_handyman'
	);

	$route = sanitize_text_field( $atts['route'] );
	if ( empty( $route ) ) {
		$route = '/';
	}

	boldfix_enqueue_assets( $route );

	return '<div id="boldfix-app" data-initial-route="' . esc_attr( $route ) . '"></div>';
}
add_shortcode( 'boldfix_handyman', 'boldfix_handyman_shortcode' );

/**
 * Register a Full-Width Page Template selectable inside WordPress Page Editor.
 */
function boldfix_register_page_template( $templates ) {
	$templates['boldfix-fullpage.php'] = 'Boldfix Full-Width App Page';
	return $templates;
}
add_filter( 'theme_page_templates', 'boldfix_register_page_template' );

function boldfix_load_page_template( $template ) {
	if ( is_page() ) {
		$selected = get_page_template_slug( get_queried_object_id() );
		if ( 'boldfix-fullpage.php' === $selected ) {
			$plugin_template = BOLDFIX_PLUGIN_DIR . 'templates/boldfix-fullpage.php';
			if ( file_exists( $plugin_template ) ) {
				return $plugin_template;
			}
		}
	}
	return $template;
}
add_filter( 'template_include', 'boldfix_load_page_template' );

/**
 * Register REST API endpoints under namespace boldfix/v1.
 */
function boldfix_register_rest_routes() {
	register_rest_route(
		'boldfix/v1',
		'/public/site-data',
		array(
			'methods'             => 'GET',
			'permission_callback' => '__return_true',
			'callback'            => 'boldfix_rest_public_site_data',
		)
	);

	register_rest_route(
		'boldfix/v1',
		'/enquiries',
		array(
			'methods'             => 'POST',
			'permission_callback' => '__return_true',
			'callback'            => 'boldfix_rest_create_enquiry',
		)
	);

	register_rest_route(
		'boldfix/v1',
		'/contact',
		array(
			'methods'             => 'POST',
			'permission_callback' => '__return_true',
			'callback'            => 'boldfix_rest_create_contact',
		)
	);

	register_rest_route(
		'boldfix/v1',
		'/admin/overview',
		array(
			'methods'             => 'GET',
			'permission_callback' => 'boldfix_rest_admin_check',
			'callback'            => 'boldfix_rest_admin_overview',
		)
	);

	register_rest_route(
		'boldfix/v1',
		'/admin/config/(?P<key>[a-z_]+)',
		array(
			'methods'             => 'PUT',
			'permission_callback' => 'boldfix_rest_admin_check',
			'callback'            => 'boldfix_rest_save_config',
		)
	);

	register_rest_route(
		'boldfix/v1',
		'/admin/reviews',
		array(
			'methods'             => 'POST',
			'permission_callback' => 'boldfix_rest_admin_check',
			'callback'            => 'boldfix_rest_add_review',
		)
	);

	register_rest_route(
		'boldfix/v1',
		'/admin/reviews/(?P<id>\d+)',
		array(
			'methods'             => 'DELETE',
			'permission_callback' => 'boldfix_rest_admin_check',
			'callback'            => 'boldfix_rest_delete_review',
		)
	);

	register_rest_route(
		'boldfix/v1',
		'/admin/professionals',
		array(
			'methods'             => 'POST',
			'permission_callback' => 'boldfix_rest_admin_check',
			'callback'            => 'boldfix_rest_add_professional',
		)
	);

	register_rest_route(
		'boldfix/v1',
		'/admin/professionals/(?P<id>\d+)',
		array(
			'methods'             => 'DELETE',
			'permission_callback' => 'boldfix_rest_admin_check',
			'callback'            => 'boldfix_rest_delete_professional',
		)
	);

	register_rest_route(
		'boldfix/v1',
		'/admin/enquiries/(?P<id>\d+)',
		array(
			'methods'             => 'PATCH',
			'permission_callback' => 'boldfix_rest_admin_check',
			'callback'            => 'boldfix_rest_update_enquiry',
		)
	);
}
add_action( 'rest_api_init', 'boldfix_register_rest_routes' );

function boldfix_rest_admin_check() {
	return current_user_can( 'manage_options' );
}

function boldfix_rest_public_site_data() {
	$defaults = boldfix_get_default_configs();
	$business = get_option( 'boldfix_config_business', $defaults['business'] );
	$showcases = get_option( 'boldfix_config_project_showcases', $defaults['project_showcases'] );
	$service_areas = get_option( 'boldfix_config_service_areas', array() );
	$plans = get_option( 'boldfix_config_membership_plans', array() );
	$faqs = get_option( 'boldfix_config_faqs', array() );
	$reviews = get_option( 'boldfix_config_reviews', array() );
	$professionals = get_option( 'boldfix_config_professionals', array() );

	return rest_ensure_response(
		array(
			'business'         => is_array( $business ) ? $business : $defaults['business'],
			'serviceAreas'     => is_array( $service_areas ) ? $service_areas : array(),
			'membershipPlans'  => is_array( $plans ) ? $plans : array(),
			'faqs'             => is_array( $faqs ) ? $faqs : array(),
			'projectShowcases' => is_array( $showcases ) ? $showcases : $defaults['project_showcases'],
			'reviews'          => is_array( $reviews ) ? $reviews : array(),
			'professionals'    => is_array( $professionals ) ? $professionals : array(),
		)
	);
}

function boldfix_rest_create_enquiry( WP_REST_Request $request ) {
	global $wpdb;
	$body = $request->get_json_params();

	$customer_name = sanitize_text_field( $body['customerName'] ?? '' );
	$phone         = sanitize_text_field( $body['phone'] ?? '' );
	$email         = sanitize_email( $body['email'] ?? '' );
	$city          = sanitize_text_field( $body['city'] ?? 'Addis Ababa' );
	$neighborhood  = sanitize_text_field( $body['neighborhood'] ?? '' );
	$property_type = sanitize_text_field( $body['propertyType'] ?? 'Apartment' );
	$property_size = sanitize_text_field( $body['propertySize'] ?? '' );
	$address_notes = sanitize_textarea_field( $body['addressInstructions'] ?? '' );
	$service_type  = sanitize_text_field( $body['serviceType'] ?? 'assessment' );
	$description   = sanitize_textarea_field( $body['description'] ?? '' );
	$priority      = sanitize_text_field( $body['priority'] ?? 'Standard' );
	$pref_date     = sanitize_text_field( $body['preferredDate'] ?? '' );
	$pref_time     = sanitize_text_field( $body['preferredTime'] ?? '' );
	$notes         = sanitize_textarea_field( $body['notes'] ?? '' );

	if ( strlen( $customer_name ) < 2 || strlen( $phone ) < 7 || strlen( $description ) < 3 ) {
		return new WP_REST_Response(
			array( 'error' => 'Please enter customer name, Ethiopian phone number, and description.' ),
			400
		);
	}

	$reference_code = 'BFX-' . gmdate( 'Y' ) . '-' . strtoupper( substr( md5( uniqid( '', true ) ), 0, 4 ) );
	$table          = $wpdb->prefix . 'boldfix_enquiries';

	$wpdb->insert(
		$table,
		array(
			'reference_code'       => $reference_code,
			'customer_name'        => $customer_name,
			'phone'                => $phone,
			'email'                => $email,
			'city'                 => $city,
			'neighborhood'         => $neighborhood,
			'property_type'        => $property_type,
			'property_size'        => $property_size,
			'address_instructions' => $address_notes,
			'service_type'         => $service_type,
			'selected_services'    => wp_json_encode( $body['selectedServices'] ?? array() ),
			'description'          => $description,
			'priority'             => $priority,
			'preferred_date'       => $pref_date,
			'preferred_time'       => $pref_time,
			'notes'                => $notes,
			'photos'               => wp_json_encode( $body['photos'] ?? array() ),
			'status'               => 'received',
		)
	);

	$business    = get_option( 'boldfix_config_business', array() );
	$notify_to   = ! empty( $business['email'] ) ? $business['email'] : get_option( 'admin_email' );
	$mail_body   = "New Boldfix Booking Request ({$reference_code})\n\n"
		. "Customer: {$customer_name}\n"
		. "Phone: {$phone}\n"
		. "Area: {$city} / {$neighborhood}\n"
		. "Type: {$service_type} ({$priority})\n\n"
		. "Description:\n{$description}\n";
	wp_mail( $notify_to, "[Boldfix] New Request {$reference_code} — {$neighborhood}", $mail_body );

	return new WP_REST_Response(
		array(
			'enquiry' => array(
				'id'            => (int) $wpdb->insert_id,
				'referenceCode' => $reference_code,
			),
		),
		201
	);
}

function boldfix_rest_create_contact( WP_REST_Request $request ) {
	global $wpdb;
	$body    = $request->get_json_params();
	$name    = sanitize_text_field( $body['name'] ?? '' );
	$phone   = sanitize_text_field( $body['phone'] ?? '' );
	$email   = sanitize_email( $body['email'] ?? '' );
	$subject = sanitize_text_field( $body['subject'] ?? 'General Enquiry' );
	$message = sanitize_textarea_field( $body['message'] ?? '' );

	if ( strlen( $name ) < 2 || strlen( $phone ) < 7 || strlen( $message ) < 5 ) {
		return new WP_REST_Response(
			array( 'error' => 'Name, phone, and message are required.' ),
			400
		);
	}

	$table = $wpdb->prefix . 'boldfix_contacts';
	$wpdb->insert(
		$table,
		array(
			'name'    => $name,
			'phone'   => $phone,
			'email'   => $email,
			'subject' => $subject,
			'message' => $message,
		)
	);

	$business  = get_option( 'boldfix_config_business', array() );
	$notify_to = ! empty( $business['email'] ) ? $business['email'] : get_option( 'admin_email' );
	wp_mail(
		$notify_to,
		"[Boldfix Contact] {$subject} — {$name}",
		"From: {$name} ({$phone} / {$email})\n\n{$message}"
	);

	return new WP_REST_Response( array( 'ok' => true ), 201 );
}

function boldfix_rest_admin_overview() {
	global $wpdb;
	$table = $wpdb->prefix . 'boldfix_enquiries';
	$rows  = $wpdb->get_results( "SELECT * FROM {$table} ORDER BY id DESC LIMIT 100", ARRAY_A );

	$enquiries = array();
	foreach ( (array) $rows as $row ) {
		$enquiries[] = array(
			'id'                       => (int) $row['id'],
			'referenceCode'            => $row['reference_code'],
			'userId'                   => null,
			'customerName'             => $row['customer_name'],
			'phone'                    => $row['phone'],
			'neighborhood'             => $row['neighborhood'],
			'city'                     => $row['city'],
			'serviceType'              => $row['service_type'],
			'status'                   => $row['status'],
			'assignedProfessionalName' => $row['assigned_professional_name'],
			'description'              => $row['description'],
			'createdAt'                => $row['created_at'],
		);
	}

	return rest_ensure_response(
		array(
			'enquiries' => $enquiries,
			'payments'  => array(),
			'customers' => array(),
		)
	);
}

function boldfix_rest_save_config( WP_REST_Request $request ) {
	$key     = sanitize_key( $request['key'] );
	$allowed = array( 'business', 'membership_plans', 'project_showcases', 'service_areas', 'faqs' );
	if ( ! in_array( $key, $allowed, true ) ) {
		return new WP_REST_Response( array( 'error' => 'Invalid config key.' ), 400 );
	}
	$body = $request->get_json_params();
	update_option( 'boldfix_config_' . $key, $body['value'] ?? array() );
	return rest_ensure_response( array( 'ok' => true ) );
}

function boldfix_rest_add_review( WP_REST_Request $request ) {
	$body    = $request->get_json_params();
	$reviews = get_option( 'boldfix_config_reviews', array() );
	if ( ! is_array( $reviews ) ) {
		$reviews = array();
	}
	$new_id = time() + wp_rand( 1, 999 );
	array_unshift(
		$reviews,
		array(
			'id'              => $new_id,
			'customerName'    => sanitize_text_field( $body['customerName'] ?? '' ),
			'neighborhood'    => sanitize_text_field( $body['neighborhood'] ?? 'Addis Ababa' ),
			'city'            => sanitize_text_field( $body['city'] ?? 'Addis Ababa' ),
			'rating'          => max( 1, min( 5, (int) ( $body['rating'] ?? 5 ) ) ),
			'serviceCategory' => sanitize_text_field( $body['serviceCategory'] ?? 'General Home Maintenance' ),
			'content'         => sanitize_textarea_field( $body['content'] ?? '' ),
			'photoUrl'        => esc_url_raw( $body['photoUrl'] ?? '' ),
			'isVerified'      => true,
			'published'       => true,
			'createdAt'       => gmdate( 'c' ),
		)
	);
	update_option( 'boldfix_config_reviews', $reviews );
	return new WP_REST_Response( array( 'ok' => true, 'id' => $new_id ), 201 );
}

function boldfix_rest_delete_review( WP_REST_Request $request ) {
	$id       = (int) $request['id'];
	$reviews  = get_option( 'boldfix_config_reviews', array() );
	$filtered = array_values(
		array_filter(
			(array) $reviews,
			function ( $r ) use ( $id ) {
				return (int) ( $r['id'] ?? 0 ) !== $id;
			}
		)
	);
	update_option( 'boldfix_config_reviews', $filtered );
	return rest_ensure_response( array( 'ok' => true ) );
}

function boldfix_rest_add_professional( WP_REST_Request $request ) {
	$body  = $request->get_json_params();
	$pros  = get_option( 'boldfix_config_professionals', array() );
	if ( ! is_array( $pros ) ) {
		$pros = array();
	}
	$new_id = time() + wp_rand( 1, 999 );
	$pros[] = array(
		'id'              => $new_id,
		'name'            => sanitize_text_field( $body['name'] ?? '' ),
		'roleTitle'       => sanitize_text_field( $body['roleTitle'] ?? 'Senior Home Technician' ),
		'specialization'  => sanitize_text_field( $body['specialization'] ?? '' ),
		'experienceLabel' => sanitize_text_field( $body['experienceLabel'] ?? '' ),
		'skillsJson'      => is_array( $body['skillsJson'] ?? null ) ? array_map( 'sanitize_text_field', $body['skillsJson'] ) : array(),
		'bio'             => sanitize_textarea_field( $body['bio'] ?? '' ),
		'photoUrl'        => sanitize_text_field( $body['photoUrl'] ?? '/src/assets/images/boldfix_solar_electrical_enhanced_1797455525828.jpg' ),
		'status'          => 'active',
		'isPublished'     => true,
	);
	update_option( 'boldfix_config_professionals', $pros );
	return new WP_REST_Response( array( 'ok' => true, 'id' => $new_id ), 201 );
}

function boldfix_rest_delete_professional( WP_REST_Request $request ) {
	$id       = (int) $request['id'];
	$pros     = get_option( 'boldfix_config_professionals', array() );
	$filtered = array_values(
		array_filter(
			(array) $pros,
			function ( $p ) use ( $id ) {
				return (int) ( $p['id'] ?? 0 ) !== $id;
			}
		)
	);
	update_option( 'boldfix_config_professionals', $filtered );
	return rest_ensure_response( array( 'ok' => true ) );
}

function boldfix_rest_update_enquiry( WP_REST_Request $request ) {
	global $wpdb;
	$id     = (int) $request['id'];
	$body   = $request->get_json_params();
	$table  = $wpdb->prefix . 'boldfix_enquiries';
	$fields = array();

	if ( isset( $body['status'] ) ) {
		$fields['status'] = sanitize_text_field( $body['status'] );
	}
	if ( isset( $body['assignedProfessionalName'] ) ) {
		$fields['assigned_professional_name'] = sanitize_text_field( $body['assignedProfessionalName'] );
	}
	if ( ! empty( $fields ) ) {
		$wpdb->update( $table, $fields, array( 'id' => $id ) );
	}
	return rest_ensure_response( array( 'ok' => true ) );
}

/**
 * WordPress Admin Menu Page showing bookings, contacts, and shortcode setup.
 */
function boldfix_register_admin_menu() {
	add_menu_page(
		'Boldfix Handyman',
		'Boldfix Handyman',
		'manage_options',
		'boldfix-handyman',
		'boldfix_render_admin_page',
		'dashicons-hammer',
		26
	);
}
add_action( 'admin_menu', 'boldfix_register_admin_menu' );

function boldfix_render_admin_page() {
	global $wpdb;
	$enquiries = $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}boldfix_enquiries ORDER BY id DESC LIMIT 50" );
	$contacts  = $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}boldfix_contacts ORDER BY id DESC LIMIT 50" );
	$has_dist  = file_exists( BOLDFIX_PLUGIN_DIR . 'dist/.vite/manifest.json' ) || file_exists( BOLDFIX_PLUGIN_DIR . 'dist/manifest.json' );
	?>
	<div class="wrap">
		<h1>Boldfix Handyman Services — WordPress Control Center</h1>
		<p><strong>Status:</strong> <?php echo $has_dist ? '<span style="color:green;">Production Bundle Ready (dist/ found)</span>' : '<span style="color:red;">Missing dist/ folder — run npm run build:wp before uploading.</span>'; ?></p>

		<div class="card" style="max-width: 820px; padding: 16px; margin: 16px 0;">
			<h2>How to Launch on WordPress</h2>
			<ol>
				<li>Create a WordPress Page (e.g. <strong>Home</strong>) and select <strong>Boldfix Full-Width App Page</strong> under Page Attributes &rarr; Template, OR paste <code>[boldfix_handyman]</code> into any page block.</li>
				<li>Set that page as your Homepage under <strong>Settings &rarr; Reading &rarr; A static page</strong>.</li>
				<li>Use optional section shortcodes on dedicated pages: <code>[boldfix_handyman route="/services"]</code>, <code>[boldfix_handyman route="/pricing"]</code>, <code>[boldfix_handyman route="/book"]</code>, or open the interactive admin console at <code>#/admin</code>.</li>
			</ol>
		</div>

		<h2>Recent Booking &amp; Assessment Requests (<?php echo count( (array) $enquiries ); ?>)</h2>
		<table class="widefat striped" style="max-width: 1080px;">
			<thead>
				<tr>
					<th>Reference</th>
					<th>Customer</th>
					<th>Phone</th>
					<th>Area</th>
					<th>Type</th>
					<th>Status</th>
					<th>Date</th>
				</tr>
			</thead>
			<tbody>
				<?php if ( empty( $enquiries ) ) : ?>
					<tr><td colspan="7">No bookings received yet.</td></tr>
				<?php else : ?>
					<?php foreach ( $enquiries as $row ) : ?>
						<tr>
							<td><strong><?php echo esc_html( $row->reference_code ); ?></strong></td>
							<td><?php echo esc_html( $row->customer_name ); ?></td>
							<td><?php echo esc_html( $row->phone ); ?></td>
							<td><?php echo esc_html( $row->city . ' · ' . $row->neighborhood ); ?></td>
							<td><?php echo esc_html( $row->service_type ); ?></td>
							<td><?php echo esc_html( $row->status ); ?></td>
							<td><?php echo esc_html( $row->created_at ); ?></td>
						</tr>
					<?php endforeach; ?>
				<?php endif; ?>
			</tbody>
		</table>

		<h2 style="margin-top: 28px;">Recent Contact Messages (<?php echo count( (array) $contacts ); ?>)</h2>
		<table class="widefat striped" style="max-width: 1080px;">
			<thead>
				<tr>
					<th>Name</th>
					<th>Phone</th>
					<th>Subject</th>
					<th>Message</th>
					<th>Date</th>
				</tr>
			</thead>
			<tbody>
				<?php if ( empty( $contacts ) ) : ?>
					<tr><td colspan="5">No contact messages yet.</td></tr>
				<?php else : ?>
					<?php foreach ( $contacts as $c ) : ?>
						<tr>
							<td><?php echo esc_html( $c->name ); ?></td>
							<td><?php echo esc_html( $c->phone ); ?></td>
							<td><?php echo esc_html( $c->subject ); ?></td>
							<td><?php echo esc_html( $c->message ); ?></td>
							<td><?php echo esc_html( $c->created_at ); ?></td>
						</tr>
					<?php endforeach; ?>
				<?php endif; ?>
			</tbody>
		</table>
	</div>
	<?php
}
