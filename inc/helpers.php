<?php
/**
 * Helper functions used by block render templates.
 *
 * @package MokshyaBlocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Deterministically assign a swatch color to a category term so the same
 * category always renders with the same tag color across the site.
 *
 * @param WP_Term|int $term Category term or term ID.
 * @return string Hex color.
 */
function mokshya_blocks_featured_post_category_color( $term ) {
	$palette = array( '#C4622D', '#4A7C59', '#3B6E8F', '#8A5FB0', '#B0533B', '#5C7A99' );

	$term_id = is_object( $term ) ? $term->term_id : absint( $term );

	if ( ! $term_id ) {
		return $palette[0];
	}

	$index = $term_id % count( $palette );

	return $palette[ $index ];
}

/**
 * Estimate reading time for a post based on word count (~200 words/min).
 *
 * @param WP_Post $post Post object.
 * @return string e.g. "4 min read".
 */
function mokshya_blocks_featured_post_read_time( $post ) {
	$word_count = str_word_count( wp_strip_all_tags( $post->post_content ) );
	$minutes    = max( 1, (int) ceil( $word_count / 200 ) );

	/* translators: %d: number of minutes. */
	return sprintf( _n( '%d min read', '%d min read', $minutes, 'mokshya-blocks' ), $minutes );
}
