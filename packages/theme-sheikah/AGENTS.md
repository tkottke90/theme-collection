# AGENTS.md — @tkottke90/theme-sheikah

Guidance for AI agents (and people) who **use** this package, or who need to
build UI that matches it. It has two parts:

1. [Style guide](#1-style-guide): the design rules, so you can style elements
   this package doesn't include and have them belong.
2. [Package overview and usage](#2-package-overview-and-usage): what ships, and
   how to use it in a vanilla project and in Preact.

If you are working on this package's source inside its monorepo, also follow
the repository's root `AGENTS.md` and `CONTRIBUTING.md`.

---

## 1. Style guide

### The idea in one paragraph

A dark, quiet interface lit from within: a near-black page, slabs of ancient
light-brown stone with cut corners, and one cold teal glow that marks whatever
is alive or can be acted on. It should feel like a rune-carved ruin whose
inscriptions still faintly glow, where magic and machinery are the same thing.
Decoration is thin line art; light is the only ornament.

### Rules

1. **Dark only.** The page is `--color-bg`; surfaces step up through
   `--color-surface` and `--color-surface-alt`. Never put these components on a
   light background.
2. **Two colours do the work.** Stone (`--color-stone-100` to `-700`, the light
   browns) is structure: edges, rules, headings. Teal (`--color-brand-500`) is
   light: actions, links, focus and anything active. Don't add a third accent;
   the status colours are for callouts only.
3. **Things that can be acted on glow.** Buttons and focused fields use
   `--shadow-glow`; their hover state uses `--shadow-glow-strong`. Passive stone
   surfaces glow only faintly (`--shadow-glow-stone`). A glow on something that
   does nothing is a lie.
4. **Cut corners, not rounded ones.** Panels cut their corners at 45 degrees
   (see `runeFrameCss` in `src/rune-frame-css.ts`); controls keep a barely
   rounded `--radius-theme`. Don't round panels.
5. **Edges are one-pixel lines.** Stone for structure, teal for interaction.
   Glow comes from `drop-shadow` on a cut-corner frame and `box-shadow` on a
   rectangle; never thicken a border to add emphasis.
6. **Ink.** Text is `--color-text`; secondary text is `--color-text-muted`;
   headings are `--font-display` in `--color-stone-100`. Text on a glowing teal
   fill is `--color-on-glow`. Every pairing was checked at 4.5:1 or better.
7. **Motion is slow and optional.** Pulses run 2 to 3 seconds and stop under
   `prefers-reduced-motion`.

### Using the tokens

Load the tokens on your page (see [Part 2](#tokens-for-your-own-elements)) and
style your own elements with `var(--color-…)`, `var(--font-…)`. Never paste the
hex values; the token file is generated from the theme's single source.

Components declare the tokens inside their own shadow roots. Overriding a
token on `:root` restyles **your** elements but **not** the components. To
restyle a component, set the token **on the element**:
`theme-button { --color-brand-500: … }`.

### Do and don't

- **Do** use `theme-field` (or a `<label>`) for every form control.
- **Do** use one `theme-rune-frame` per view at most; it is the showpiece.
- **Don't** rely on colour alone for meaning.
- **Don't** make a custom element glow brighter than a button; the glow ranks
  what is interactive.
- **Don't** use `box-shadow` on a clip-path element: the clip cuts it off. Use
  `filter: drop-shadow()` on a wrapper, as `runeFrameCss` does.

A recipe for a badge the package doesn't ship:

```css
.badge {
  padding: 0.125rem 0.5rem;
  border: 1px solid var(--color-brand-600);
  color: var(--color-brand-500);
  background: var(--color-surface);
  box-shadow: var(--shadow-glow);
  font: 0.75rem var(--font-sans);
  letter-spacing: 0.08em;
}
```

---

## 2. Package overview and usage

### What it is

`@tkottke90/theme-sheikah` is a library of **framework-agnostic Web
Components** built with [Lit](https://lit.dev). Each component is a custom
element with its own Shadow DOM and styles, so it works in plain HTML, Preact,
or any framework that renders DOM.

- Importing the package **registers every `theme-*` element** as a side effect.
- ESM (`dist/index.mjs`) and CommonJS (`dist/index.cjs`) builds, with types.
- **`lit` is a peer dependency** (`^3.2.0`) and is not bundled: install it
  alongside, and make sure your toolchain or import map can resolve `lit`.
- `@tkottke90/theme-sheikah/tokens.css` exports the design tokens as plain
  `:root` custom properties for styling your own elements.
- Designed for a **dark page** (`--color-bg`); there is no light mode. The
  display face is Cinzel, which the package doesn't load (headings fall back to
  Georgia); add Google Fonts' `Cinzel` (500, 700) to use it.

### Components

| Tag                                             | What it is            | Attributes / properties                                                                                                                |
| ----------------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `theme-button`                                  | Button                | `label`, `variant` (`primary`, `secondary`, `ghost`), `disabled`, `type` (`button`, `submit`, `reset`), `aria-label`; or slot the text |
| `theme-card`                                    | Content surface       | `heading`; slot content                                                                                                                |
| `theme-container`                               | Neutral wrapper       | `as` (`div`, `ol`, `ul`; `ol` numbers, `ul` bullets)                                                                                   |
| `theme-item`                                    | List row              | `as` (`li`, `div`)                                                                                                                     |
| `theme-detail`                                  | Collapsible section   | `summary`; slot content                                                                                                                |
| `theme-blockquote`                              | Callout               | `type` (`info`, `tip`, `question`, `success`, `warning`, `failure`, `danger`, `bug`, `example`, `quote`)                               |
| `theme-heading`                                 | Heading               | `level` (1–4)                                                                                                                          |
| `theme-text`                                    | Body copy or caption  | `variant` (`body`, `caption`)                                                                                                          |
| `theme-link`                                    | Link                  | `href`                                                                                                                                 |
| `theme-field`                                   | Label above a control | `label`, `for`; slot the control                                                                                                       |
| `theme-input`                                   | Form control          | `type` (`text`, `email`, `password`, `number`, `checkbox`, `radio`), `name`, `value`, `placeholder`, `checked`, `disabled`             |
| `theme-select`                                  | Form control          | `name`, `value`, `disabled`; `<option>` children                                                                                       |
| `theme-textarea`                                | Form control          | `name`, `value`, `placeholder`, `rows`, `disabled`                                                                                     |
| `theme-skeleton-heading`, `theme-skeleton-text` | Loading placeholders  | `width`                                                                                                                                |
| `theme-rune-frame`                              | Tablet panel          | `heading`, `active`; slot content. One per view; use `theme-card` otherwise                                                            |
| `theme-eye`                                     | Eye emblem            | `label` (omit to hide as decoration), `watching` (pulses the pupil); size with `--eye-size`                                            |
| `theme-rune-divider`                            | Circuit-line divider  | slot an optional short label                                                                                                           |
| `theme-spinner`                                 | Loading spinner       | `label` (default "Loading"); size with `--spinner-size`                                                                                |

Form controls are **form-associated**: inside a `<form>` they submit under
their `name`, reset with the form, follow `<fieldset disabled>`, fire `change`
from the element, and work with `<label for>` or a wrapping `<label>`. Radios
group by `name`. Each control forwards its accessible name (its `aria-label`,
else its `<label>`'s text) to the native element inside it; `theme-field`
names the control it wraps with its label; wrapping radios in an element, it
names that element as a `radiogroup`, so each radio keeps its own label.

### Vanilla (with a bundler)

```bash
npm install @tkottke90/theme-sheikah lit
```

```js
// main.js — once, at your entry point
import "@tkottke90/theme-sheikah"; // registers the elements
import "@tkottke90/theme-sheikah/tokens.css"; // tokens for your own CSS
```

```html
<body style="background: var(--color-bg); color: var(--color-text)">
  <form id="contact">
    <theme-field label="Email">
      <theme-input name="email" type="email"></theme-input>
    </theme-field>
    <label><theme-input type="checkbox" name="news" value="yes"></theme-input> Newsletter</label>
    <theme-button label="Send"></theme-button>
  </form>
</body>
```

Set non-string values as **properties** from script, and listen for events on
the element:

```js
document.querySelector("theme-input[name=email]").addEventListener("change", (e) => {
  console.log(e.target.value);
});
```

### Vanilla (no bundler)

Browsers need an import map to resolve `lit` and the packages Lit imports
internally. All seven entries are required:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@tkottke90/theme-sheikah/dist/tokens.css"
/>
<script type="importmap">
  {
    "imports": {
      "lit": "https://cdn.jsdelivr.net/npm/lit@3/index.js",
      "lit/": "https://cdn.jsdelivr.net/npm/lit@3/",
      "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js",
      "lit-html/": "https://cdn.jsdelivr.net/npm/lit-html@3/",
      "lit-element/": "https://cdn.jsdelivr.net/npm/lit-element@4/",
      "@lit/reactive-element": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2/reactive-element.js",
      "@lit/reactive-element/": "https://cdn.jsdelivr.net/npm/@lit/reactive-element@2/"
    }
  }
</script>
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@tkottke90/theme-sheikah/dist/index.mjs"
></script>
```

### Preact

Import once at your entry point, then use the tags directly in JSX. Preact
sets them as **properties**, so `checked={true}` and `rows={3}` arrive typed,
`onChange` receives the element's `change` event, and a native `<form>`
collects the controls' values on submit.

```jsx
import "@tkottke90/theme-sheikah";
import "@tkottke90/theme-sheikah/tokens.css";

export function Contact() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        console.log([...new FormData(e.currentTarget)]);
      }}
    >
      <theme-field label="Email">
        <theme-input name="email" type="email" onChange={(e) => console.log(e.target.value)} />
      </theme-field>
      <theme-button label="Send" />
    </form>
  );
}
```

**TypeScript.** Declare the custom tags once (for example in
`src/theme-sheikah.d.ts`):

```ts
import type { ThemeButton, ThemeInput } from "@tkottke90/theme-sheikah";

type ThemeProps<T> = preact.JSX.HTMLAttributes<HTMLElement> &
  Partial<Omit<T, keyof HTMLElement>> & { style?: preact.JSX.CSSProperties | string };

declare module "preact" {
  namespace JSX {
    interface IntrinsicElements {
      "theme-button": ThemeProps<ThemeButton>;
      "theme-input": ThemeProps<ThemeInput>;
      // …add the other theme-* tags you use the same way
    }
  }
}
```

### Tokens for your own elements

`@tkottke90/theme-sheikah/tokens.css` defines every design token on `:root`:

- surfaces and ink: `--color-bg`, `--color-surface`, `--color-surface-alt`,
  `--color-text`, `--color-text-muted`, `--color-on-glow`
- stone (light brown): `--color-stone-100`, `-300`, `-500`, `-700`
- glow: `--color-brand-50` to `-900` (teal), and `--shadow-glow`,
  `--shadow-glow-strong`, `--shadow-glow-stone`
- status: `--color-{info,tip,question,success,warning,failure,danger,bug,example,quote}-500`
- skeleton colours, `--font-sans`, `--font-display`, `--font-mono`, `--radius-theme`

It contains tokens only, no resets or utility classes, so it is safe to load on
any page.
