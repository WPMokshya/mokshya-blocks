=== Mokshya Blocks ===
Contributors: Mokshya
Tags: blocks, gutenberg, block editor, slider, testimonials
Requires at least: 6.3
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 0.2.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Custom Gutenberg blocks for the Mokshya theme. Works as a companion plugin or standalone.

== Description ==

Mokshya Blocks provides the custom blocks used by the Mokshya theme, so your content keeps working regardless of the active theme.

All blocks appear in the block inserter under the **Mokshya Blocks Plugin** category.

= Included blocks =

* **Mokshya Hero** - Full-width hero section with a heading, supporting text, call-to-action buttons and an optional background image.
* **Mokshya Featured Post** - Grid of post cards auto-populated from your posts, optionally filtered by category or author.
* **Mokshya Slider** - Horizontally scrolling carousel with full-width, card-peek and thumbnail-nav variants.
* **Mokshya Slider Slide** - A single media-and-caption slide, used inside the Slider block.
* **Mokshya Stats / Counter** - A row of key statistics or counters.
* **Mokshya Team Members** - Team section in a grid, list or compact layout.
* **Mokshya Team Member** - A single member's photo, name, role, bio and social links, used inside the Team Members block.
* **Mokshya Testimonial** - Responsive slider of customer testimonials with quotes, author details, avatars and ratings.

== Installation ==

1. Upload the `mokshya-blocks` folder to `/wp-content/plugins/`, or install the plugin from the Plugins screen.
2. Activate **Mokshya Blocks** from the Plugins screen.
3. In the block editor, open the inserter and look for the **Mokshya Blocks Plugin** category.

No build step is required.

== Frequently Asked Questions ==

= Do I need the Mokshya theme? =

No. The blocks are self-contained and work with any theme. They are styled to match Mokshya, so other themes may need small style adjustments.

= Will my existing content break when I activate the plugin? =

No. The plugin keeps the original block names and attributes, so existing blocks render with the plugin's version.

== Changelog ==

= 0.2.0 =
* Added: Featured Post, Slider, Slider Slide, Stats / Counter, Team Members, Team Member and Testimonial blocks, moved from the Mokshya theme.
* Added: "Mokshya" prefix to all block titles.
* Added: Bundled placeholder image and helper functions so the blocks no longer depend on the theme.
* Changed: Asset versions now use file modification times, so browser caches refresh after edits.

= 0.1.0 =
* Initial plugin setup.
* Added: Hero block, moved from the Mokshya theme.
