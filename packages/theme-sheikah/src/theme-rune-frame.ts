import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { runeFrame, runeFrameCss } from "./rune-frame-css.js";
import { themeStyles } from "./generated/theme-styles.js";

/**
 * The tablet panel: a larger cut-corner stone frame with a second hairline
 * inside it and a glowing rune triangle in each corner. Use it for the one
 * thing on a page that should read as an inscribed slab, such as a hero or
 * a featured item; reach for `theme-card` for everything else.
 */
@customElement("theme-rune-frame")
export class ThemeRuneFrame extends LitElement {
  static styles = [
    themeStyles,
    runeFrameCss,
    css`
      :host {
        display: block;
      }
      .frame {
        --cut: 1.5rem;
        --frame-line: var(--color-stone-300);
        --frame-fill: var(--color-surface-alt);
        --frame-glow: var(--color-brand-500);
        --frame-glow-alpha: 18%;
      }
      :host([active]) .frame {
        --frame-glow-alpha: 45%;
      }
      /* The inner hairline: an inset, thinner echo of the outer cut. */
      .inner-line {
        position: absolute;
        inset: 0.5rem;
        border: 1px solid var(--color-stone-700);
        clip-path: polygon(
          1rem 0,
          calc(100% - 1rem) 0,
          100% 1rem,
          100% calc(100% - 1rem),
          calc(100% - 1rem) 100%,
          1rem 100%,
          0 calc(100% - 1rem),
          0 1rem
        );
        pointer-events: none;
      }
      .rune {
        position: absolute;
        width: 0.7rem;
        height: 0.6rem;
        background: var(--color-brand-500);
        clip-path: polygon(50% 0, 100% 100%, 0 100%);
        filter: drop-shadow(0 0 4px var(--color-brand-500));
        animation: rune-pulse 3.2s ease-in-out infinite;
      }
      .rune.tl {
        top: 0.9rem;
        left: 0.9rem;
        transform: rotate(-45deg);
      }
      .rune.tr {
        top: 0.9rem;
        right: 0.9rem;
        transform: rotate(45deg);
      }
      .rune.bl {
        bottom: 0.9rem;
        left: 0.9rem;
        transform: rotate(-135deg);
      }
      .rune.br {
        bottom: 0.9rem;
        right: 0.9rem;
        transform: rotate(135deg);
      }
      @keyframes rune-pulse {
        0%,
        100% {
          opacity: 0.55;
        }
        50% {
          opacity: 1;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .rune {
          animation: none;
        }
      }
    `,
  ];

  @property({ type: String }) heading = "";
  /** Brightens the glow, e.g. for a selected or featured frame. */
  @property({ type: Boolean, reflect: true }) active = false;

  render() {
    return runeFrame(
      html`<span class="inner-line"></span> <span class="rune tl"></span
        ><span class="rune tr"></span> <span class="rune bl"></span><span class="rune br"></span>
        ${
          this.heading
            ? html`<h2
                class="relative m-0 mb-3 font-display text-2xl font-semibold tracking-wide text-stone-100"
              >
                ${this.heading}
              </h2>`
            : null
        }
        <div class="relative font-sans text-text"><slot></slot></div>`,
      "px-8 py-7",
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "theme-rune-frame": ThemeRuneFrame;
  }
}
