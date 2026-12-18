import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { runeFrame, runeFrameCss } from "./rune-frame-css.js";
import { themeStyles } from "./generated/theme-styles.js";

@customElement("theme-card")
export class ThemeCard extends LitElement {
  static styles = [
    themeStyles,
    runeFrameCss,
    css`
      :host {
        display: block;
      }
    `,
  ];

  @property({ type: String }) heading = "";

  render() {
    return runeFrame(
      html`${
          this.heading
            ? html`<h2 class="m-0 mb-2 font-display text-xl font-semibold text-stone-100">
                ${this.heading}
              </h2>`
            : null
        } <slot></slot>`,
      "card font-sans text-text px-5 py-4",
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "theme-card": ThemeCard;
  }
}
