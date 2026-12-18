<?php
/**
 * Template Name: Boldfix Full-Width App Page
 * Description: Clean full-width page shell for launching the Boldfix Handyman Services platform as a primary WordPress website.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

boldfix_enqueue_assets( '/' );
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title><?php wp_title( '|', true, 'right' ); ?><?php bloginfo( 'name' ); ?></title>
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'boldfix-fullpage-template' ); ?> style="margin:0;padding:0;background:#F9F7F2;">
	<?php wp_body_open(); ?>
	<div id="boldfix-app" data-initial-route="/"></div>
	<?php wp_footer(); ?>
</body>
</html>
