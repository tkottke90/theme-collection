# Package page screenshot — design

Status: approved. Date: 2026-12-18.

## Intent and why

The theme's package page (`/themes/packages/<name>/`) should let the owner
study a theme at full size before installing it. Today the page is
title → description → Storybook button → install steps, with no image. The
home gallery and Themes list show the screenshot cropped to a small tile;
this page is the one place the whole capture should be visible.

## Goals

- Package page reads: title → screenshot → description → Storybook link →
  install steps.
- The screenshot shows at natural height (no crop), so the full-page demo
  capture is visible end to end.
- Matches the site's existing visual language (rounded corners, hairline
  border, like the cards on the home gallery).

## Non-goals

- No changes to the install steps, the private-registry details block, or
  any other page.
- No lightbox/zoom interaction — the image scrolls naturally in the page.
- No new build steps; the screenshot is already built and served.

## Constraints

- `pkg.screenshot` can be `null` (data allows a package without a
  screenshot; every current package has one). The template must guard.
- Images are full-page captures, 1000px wide and 1260–2300px tall.

## Approaches considered

1. **Natural-height image below the title (chosen).** The whole capture is
   visible; it's the only place on the site that shows it fully, which is
   exactly the "look at it more closely" goal. Trades off: a tall page for
   tall screenshots.
2. **Fixed-height hero crop.** Contained, pretty — but it would show the
   same top-of-demo view the listing cards already show, defeating the
   purpose.
3. **Embed the Storybook demo in an iframe.** Interactive, but heavy, and
   the Storybook link already exists on the page; unrelated scope.

## Decisions

- Placement directly under the `<h1>` title, before the description
  paragraph.
- Natural height, no crop; `max-w` bounded by the content column
  (`--content-max` is 960px; images are 1000px wide, so they scale down
  slightly).
- Rounded corners and hairline border to match `tdk-card` styling.
- Image is not a link; the Storybook button stays with the description.
- Guard the markup on `pkg.screenshot` and skip the image when absent.

## Left to the builder

- Exact Tailwind classes (consistent with existing image classes on the
  home gallery and Themes list).
- Alt text — convention elsewhere is `alt="Preview of {{ pkg.name }}"`.
