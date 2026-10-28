=== Mokshya Blocks ===
Contributors: Mokshya
Tags: blocks, gutenberg, block editor, slider, testimonials
Requires at least: 6.3
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 0.2.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Hero, featured posts, slider, stats, team and testimonial blocks for the block editor. Works with any theme.

== Description ==

Mokshya Blocks adds a set of ready-made content blocks to the block editor: hero sections, post grids, sliders, statistics, team sections and testimonials.

Each block ships with its own styles and scripts, so it works with any theme, block or classic, and needs no build step or extra setup.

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

= Source code and bug reports =

Development happens on GitHub: [github.com/Sakarrr/mokshya-blocks](https://github.com/Sakarrr/mokshya-blocks). Report bugs or request features in the [issue tracker](https://github.com/Sakarrr/mokshya-blocks/issues). Pull requests are welcome.

== Installation ==

1. Upload the `mokshya-blocks` folder to `/wp-content/plugins/`, or install the plugin from the Plugins screen.
2. Activate **Mokshya Blocks** from the Plugins screen.
3. In the block editor, open the inserter and look for the **Mokshya Blocks Plugin** category.

No build step is required.

== Frequently Asked Questions ==

= Does it work with my theme? =

Yes. The blocks don't depend on any particular theme. They include their own spacing and colors, so they look consistent across themes. You may want small CSS tweaks to match your theme's design exactly.

= Where do I find the blocks? =

In the block editor, open the inserter and look for the **Mokshya Blocks Plugin** category, or search for "Mokshya".

== Screenshots ==

1. All Mokshya blocks in the block inserter.
2. Mokshya Hero with a background image, overlay and two call-to-action buttons.
3. Mokshya Featured Post showing a grid of post cards with category, author, date and read time.
4. Mokshya Slider in the full-width style with captions, arrows and pagination.
5. Mokshya Stats / Counter in the boxed layout.
6. Mokshya Team Members in a grid of Team Member cards with photos, bios and social links.
7. Mokshya Testimonial slider with quotes, avatars and ratings.

== Copyright ==

Mokshya Blocks is distributed under the terms of the GNU GPL v2 or later.

All images and icons bundled with the plugin are original work created for Mokshya Blocks and are released under the same license (GPLv2 or later):

* assets/images/image.png - original placeholder artwork created for Mokshya Blocks, with no external source, used for posts and slides without media.
* blocks/*/icon.svg - block inserter icons.

The plugin bundles no third-party images, fonts or libraries.

== Changelog ==

= 0.2.0 =
* Added: Featured Post, Slider, Slider Slide, Stats / Counter, Team Members, Team Member and Testimonial blocks.
* Added: "Mokshya" prefix to all block titles.
* Added: Bundled placeholder image for posts and slides without media.
* Changed: Asset versions now use file modification times, so browser caches refresh after edits.
* Changed: Featured Post images use the core `medium_large` size, so they no longer rely on a theme-registered image size.


== Upgrade Notice ==

= 0.2.0 =
Adds seven new blocks: Featured Post, Slider, Stats / Counter, Team Members and Testimonial, plus their child blocks. Existing Hero blocks keep working unchanged.

= 0.1.0 =
* Initial plugin setup.
* Added: Hero block.

