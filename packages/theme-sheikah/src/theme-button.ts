import { css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { FormButtonElement } from "./generated/core/form-button.js";
import { themeStyles } from "./generated/theme-styles.js";

const VARIANT_CLASSES: Record<"primary" | "secondary" | "ghost", string> = {
  primary:
    "bg-brand-500 text-on-glow border border-brand-500 shadow-glow hover:bg-brand-100 hover:shadow-glow-strong",
  secondary:
    "bg-surface text-brand-500 border border-brand-500 shadow-glow hover:bg-brand-900 hover:shadow-glow-strong",
  ghost:
    "bg-transparent text-stone-100 border border-stone-500 shadow-glow-stone hover:text-brand-500 hover:border-brand-500 hover:shadow-glow",
};

@customElement("theme-button")
export class ThemeButton extends FormButtonElement {
  static styles = [
    themeStyles,
    css`
      :host {
        display: inline-block;
      }
    `,
  ];

  @property({ type: String }) label = "Click me";
  @property({ type: String, reflect: true }) variant: "primary" | "secondary" | "ghost" = "primary";

  render() {
    return html`<button
      aria-label=${ifDefined(this.accessibleName)}
      ?disabled=${this.isDisabled}
      class="rounded-theme px-5 py-2 cursor-pointer [font:inherit] font-semibold tracking-wide transition-shadow duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-100 disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-muted disabled:border-stone-700 disabled:shadow-none disabled:opacity-60 ${VARIANT_CLASSES[this.variant]}"
    >
      <slot>${this.label}</slot>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "theme-button": ThemeButton;
  }
}
