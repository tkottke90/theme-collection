# @tkottke90/theme-sheikah

A dark-only Web Component theme (built with [Lit](https://lit.dev)) of faint
teal runes glowing on ancient stone: near-black pages, light-brown stone
panels with cut corners, and buttons and borders that give off a cold light.
It suits a personal site, a gaming site, or the UI of a game. It works in any
project, with or without a framework. The look is inspired by the ancient
technology in Breath of the Wild and Tears of the Kingdom; it uses no artwork
from those games.

![Demo page for @tkottke90/theme-sheikah](./docs/screenshot.png)

> The screenshot is generated: run `npm run screenshot` after
> `npm run build-storybook`. The `Demo` story comes first, then each
> component's intro and its stories.

## Usage

```
npm install @tkottke90/theme-sheikah lit
```

```js
import "@tkottke90/theme-sheikah";
```

```html
<theme-card heading="Hello">
  <theme-text>Body content</theme-text>
</theme-card>
<theme-button label="Save"></theme-button>
```

`lit` is a peer dependency so every theme package in this repo shares a
single copy of it.

To style your own elements with the theme's colours and fonts, load the design
tokens on your page:

```js
import "@tkottke90/theme-sheikah/tokens.css";
```

**For AI agents and anyone extending the theme:** [`AGENTS.md`](./AGENTS.md)
(shipped with the package) has the style guide and usage for vanilla and
Preact projects.

The components are designed for a **dark page** (`--color-bg`, `#0a0c11`); the
theme is dark-only and has no light mode. The display face is Cinzel, which the
package doesn't load; without it headings fall back to Georgia. To load it:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link
  href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&display=swap"
  rel="stylesheet"
/>
```

## Components

`theme-button`, `theme-input`, `theme-textarea`, `theme-select`,
`theme-card`, `theme-heading`, `theme-text`, `theme-link`, `theme-container`,
`theme-item`, `theme-field`, `theme-detail`, `theme-blockquote` (10 types),
`theme-skeleton-heading`, and `theme-skeleton-text`.

Four Sheikah-specific elements sit alongside the standard set:

| Element              | What it is                                                                          | Attributes                        |
| -------------------- | ----------------------------------------------------------------------------------- | --------------------------------- |
| `theme-rune-frame`   | The tablet panel: larger cut corners, an inner hairline and glowing corner runes    | `heading`, `active`; slot content |
| `theme-eye`          | The eye emblem as glowing SVG line art; size it with `--eye-size`                   | `label`, `watching`               |
| `theme-rune-divider` | A circuit-line divider with glowing nodes; slot text to replace the middle triangle | slot (optional label)             |
| `theme-spinner`      | Loading indicator: the eye inside turning rune rings; size with `--spinner-size`    | `label`                           |

### Forms

`theme-input`, `theme-select` and `theme-textarea` are form-associated custom
elements: inside a `<form>` they submit under their `name`, reset with the
form, follow `<fieldset disabled>`, and fire `change` from the host. They're
labelable, so both `<label for="id">` and a wrapping `<label>` work, including
toggling a checkbox or radio by clicking the label text. Radios with the same
`name` form a group.

Each control passes its accessible name to the native element inside it, so
screen readers announce the label: from `aria-label` on the element, or from
its `<label>`. `theme-field` names the control it wraps with its own label
(unless the control already has a name) and focuses it when the label is
clicked. Wrapping radios, it labels their group instead: put the radios in an
element (a `<div>`) and the field names that element as a `radiogroup`, so
each radio keeps its own label.

```html
<form>
  <theme-field label="Email">
    <theme-input name="email" type="email"></theme-input>
  </theme-field>
  <label><theme-input type="checkbox" name="news" value="yes"></theme-input> Newsletter</label>
  <theme-select name="role" aria-label="Role"
    ><option>Wanderer</option>
    <option>Guardian</option></theme-select
  >
</form>
```

**Migrating:** the form controls no longer read an `accessible-label`
attribute; use `aria-label` instead. `theme-button` likewise: use `aria-label`
instead of `accessible-label`, and `type="submit"` / `type="reset"` to submit or
reset its form.

This behaviour comes from the shared `FormControlElement` and `FieldElement`
base classes (see `docs/adr/0002-shared-wc-core.md`), so a copied package gets
it for free. Restyle the controls; don't reimplement the base.

## Local development

```
npm run generate         # src/generated/: compiled theme styles + shared WC base classes
npm run build            # esbuild -> dist/{index.mjs,index.cjs,*.d.ts,tokens.css}
npm test                 # jest + jsdom
npm run storybook        # preview components
npm run build-storybook  # static Storybook, used by the screenshot
npm run screenshot       # regenerate docs/screenshot.png
```

Tokens live in `themes/sheikah/theme.css`; component styles are
compiled from them, never hand-copied.
