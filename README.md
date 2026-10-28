# Mokshya Blocks

Hero, featured posts, slider, stats, team and testimonial blocks for the WordPress block editor. Works with any theme.

- **Version:** 0.2.0
- **Requires:** WordPress 6.3+, PHP 7.4+
- **License:** GPL-2.0-or-later

## Blocks

All blocks appear in the inserter under **Mokshya Blocks Plugin**.

| Block | Name | Description |
| --- | --- | --- |
| Mokshya Hero | `mokshya/hero` | Full-width hero with heading, text, CTA buttons and an optional background image. |
| Mokshya Featured Post | `mokshya/featured-post` | Grid of post cards, optionally filtered by category or author. |
| Mokshya Slider | `mokshya/slider` | Carousel with full-width, card-peek and thumbnail-nav variants. |
| Mokshya Slider Slide | `mokshya/slider-slide` | Media-and-caption slide (only inside Slider). |
| Mokshya Stats / Counter | `mokshya/stats-counter` | A row of key statistics or counters. |
| Mokshya Team Members | `mokshya/team-members` | Team section in a grid, list or compact layout. |
| Mokshya Team Member | `mokshya/team-member` | A member's photo, name, role, bio and social links (only inside Team Members). |
| Mokshya Testimonial | `mokshya/testimonial` | Testimonial slider with quotes, authors, avatars and ratings. |

## Installation

1. Clone or copy this repository into `wp-content/plugins/mokshya-blocks`.
2. Activate **Mokshya Blocks** in **Plugins**.

There is no build step. The blocks are plain JavaScript that uses the `wp.*` globals.

### Building a release zip

Install [WP-CLI](https://wp-cli.org/) and run this command from the repository root:

```bash
wp dist-archive . mokshya-blocks.zip
```

The command creates `mokshya-blocks.zip` using `.distignore`, so development files are left out of the release archive. Before uploading it, inspect the archive with:

```bash
unzip -l mokshya-blocks.zip
```

## Structure

```
mokshya-blocks/
├── mokshya-blocks.php      # Plugin header, constants, block + category registration
├── inc/helpers.php         # Render helpers (category colors, read time)
├── assets/images/          # Shared placeholder image
├── .wordpress-org/         # WordPress.org icon, banners and screenshots (not shipped)
└── blocks/<block>/
    ├── block.json          # Block metadata (assets loaded via file:./…)
    ├── icon.svg            # Block icon (mirrored in index.js)
    ├── index.js            # Editor script
    ├── index.asset.php     # Editor script dependencies + version
    ├── render.php          # Server-side render
    ├── style.css           # Front-end + editor styles
    └── view.js             # Front-end script (slider, testimonial)
```

### Adding a block

1. Create `blocks/<block>/` with a `block.json` that uses `"category": "mokshya-blocks-plugin"` and a title starting with **Mokshya**.
2. Add an `index.asset.php` that lists the `wp-*` script dependencies.
3. Add the folder name to `$blocks` in `mokshya_blocks_register_blocks()`.
4. Add a 24×24 `icon.svg` (using `currentColor`) and the matching `icon` setting in `index.js`.

## WordPress.org assets

The plugin icon, banners and screenshots live in `.wordpress-org/`. They are excluded from the plugin zip by `.distignore` and go to the SVN `assets/` directory instead. Screenshot captions are in the `== Screenshots ==` section of `readme.txt`, in the same order as `screenshot-1.png` … `screenshot-7.png`.

## Changelog

See [readme.txt](readme.txt).
