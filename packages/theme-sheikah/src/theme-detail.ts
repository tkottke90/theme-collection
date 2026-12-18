import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { runeFrame, runeFrameCss } from "./rune-frame-css.js";
import { themeStyles } from "./generated/theme-styles.js";

@customElement("theme-detail")
export class ThemeDetail extends LitElement {
  static styles = [
    themeStyles,
    runeFrameCss,
    css`
      :host {
        display: block;
      }
      summary {
        list-style: none;
      }
      summary::-webkit-details-marker {
        display: none;
      }
      /* A small rune triangle that turns to point down when open. */
      summary::before {
        content: "";
        display: inline-block;
        width: 0.55em;
        height: 0.55em;
        margin-right: 0.6em;
        background: var(--color-brand-500);
        clip-path: polygon(0 0, 100% 50%, 0 100%);
        filter: drop-shadow(0 0 3px var(--color-brand-500));
        transition: transform 0.15s ease;
      }
      details[open] > summary::before {
        transform: rotate(90deg);
      }
      summary:focus-visible {
        outline: 2px solid var(--color-brand-500);
        outline-offset: 4px;
      }
    `,
  ];

  @property({ type: String }) summary = "";

  render() {
    return runeFrame(
      html`<details class="font-sans text-text">
        <summary class="font-semibold cursor-pointer text-stone-100 tracking-wide">
          ${this.summary}
        </summary>
        <div class="pt-2"><slot></slot></div>
      </details>`,
      "px-4 py-3",
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "theme-detail": ThemeDetail;
  }
}
