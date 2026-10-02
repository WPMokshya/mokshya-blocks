<?php
/**
 * Plugin Name:       Mokshya Blocks
 * Plugin URI:        https://github.com/Sakarrr/mokshya-blocks
 * Description:       Custom Gutenberg blocks for the Mokshya theme. Works as a companion plugin or standalone.
 * Version:           0.2.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            Sakar
 * Author URI:        https://sakarshrestha.com.np/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       mokshya-blocks
 * Domain Path:       /languages
 *
 * @package MokshyaBlocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'MOKSHYA_BLOCKS_VERSION', '0.2.0' );
define( 'MOKSHYA_BLOCKS_FILE', __FILE__ );
define( 'MOKSHYA_BLOCKS_DIR', plugin_dir_path( __FILE__ ) );
define( 'MOKSHYA_BLOCKS_URI', plugin_dir_url( __FILE__ ) );

require_once MOKSHYA_BLOCKS_DIR . 'inc/helpers.php';

/**
 * Load plugin translations.
 */
function mokshya_blocks_load_textdomain() {
	load_plugin_textdomain( 'mokshya-blocks', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
}
add_action( 'init', 'mokshya_blocks_load_textdomain' );

/**
 * Register plugin blocks.
 *
 * Runs on `init` before the theme's registration (plugins load first), so the
 * plugin's copy wins for any block that exists in both.
 */
function mokshya_blocks_register_blocks() {
	$blocks = array(
		'featured-post',
		'hero',
		'slider',
		'slider-slide',
		'stats-counter',
		'team-members',
		'team-member',
		'testimonial',
	);

	foreach ( $blocks as $block ) {
		register_block_type( MOKSHYA_BLOCKS_DIR . 'blocks/' . $block );
	}
}
add_action( 'init', 'mokshya_blocks_register_blocks' );

/**
 * Register the "Mokshya Blocks Plugin" inserter category, pinned to the top.
 *
 * @param array $categories Registered block categories.
 * @return array Modified block categories.
 */
function mokshya_blocks_register_block_categories( $categories ) {
	return array_merge(
		array(
			array(
				'slug'  => 'mokshya-blocks-plugin',
				'title' => __( 'Mokshya Blocks Plugin', 'mokshya-blocks' ),
				'icon'  => 'block-default',
			),
		),
		$categories
	);
}
add_filter( 'block_categories_all', 'mokshya_blocks_register_block_categories' );
