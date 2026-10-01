<?php
/**
 * Plugin Name:       Mokshya Blocks
 * Plugin URI:        https://github.com/Sakarrr/mokshya-blocks
 * Description:       Custom Gutenberg blocks for the Mokshya theme. Works as a companion plugin or standalone.
 * Version:           0.1.0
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

define( 'MOKSHYA_BLOCKS_VERSION', '0.1.0' );
define( 'MOKSHYA_BLOCKS_FILE', __FILE__ );
define( 'MOKSHYA_BLOCKS_DIR', plugin_dir_path( __FILE__ ) );
define( 'MOKSHYA_BLOCKS_URI', plugin_dir_url( __FILE__ ) );

/**
 * Load plugin translations.
 */
function mokshya_blocks_load_textdomain() {
	load_plugin_textdomain( 'mokshya-blocks', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
}
add_action( 'init', 'mokshya_blocks_load_textdomain' );
