import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { themeStyles } from "./generated/theme-styles.js";

/**
 * A loading spinner: the eye emblem at the centre of two counter-rotating
 * rune rings, with a glowing node orbiting the outer one and the pupil
 * pulsing. Announces itself as a status region named by `label`.
 */
@customElement("theme-spinner")
export class ThemeSpinner extends LitElement {
  static styles = [
    themeStyles,
    css`
      :host {
        display: inline-block;
        line-height: 0;
      }
      svg {
        width: var(--spinner-size, 5rem);
        height: auto;
        overflow: visible;
        color: var(--color-brand-500);
        filter: drop-shadow(0 0 6px color-mix(in srgb, var(--color-brand-500) 55%, transparent));
      }
      .line {
        fill: none;
        stroke: currentColor;
        stroke-width: 1.5;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .solid {
        fill: currentColor;
      }
      .stone {
        stroke: var(--color-stone-300);
      }
      .outer,
      .inner,
      .orbit,
      .pupil {
        transform-origin: 50px 50px;
      }
      .outer {
        animation: spin 9s linear infinite;
      }
      .inner {
        animation: spin 6s linear infinite reverse;
      }
      .orbit {
        animation: spin 2.4s linear infinite;
      }
      .pupil {
        transform-origin: 50px 50px;
        animation: pulse 2.4s ease-in-out infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes pulse {
        0%,
        100% {
          transform: scale(1);
          opacity: 0.7;
        }
        50% {
          transform: scale(1.35);
          opacity: 1;
        }
      }
      /* Reduced motion: hold still, keep the node visible so it still reads as a loader. */
      @media (prefers-reduced-motion: reduce) {
        .outer,
        .inner,
        .orbit,
        .pupil {
          animation: none;
        }
      }
    `,
  ];

  /** The accessible name announced to screen readers. */
  @property({ type: String }) label = "Loading";

  render() {
    return html`<svg viewBox="0 0 100 100" role="status" aria-label=${this.label}>
      <g class="outer">
        <circle class="line stone" cx="50" cy="50" r="46" stroke-dasharray="40 12 4 12" />
      </g>
      <g class="inner">
        <circle class="line" cx="50" cy="50" r="38" stroke-dasharray="2 9" />
      </g>
      <g class="orbit"><circle class="solid" cx="50" cy="4" r="3" /></g>
      <g transform="translate(50 50) scale(0.42) translate(-50 -41)">
        <path class="solid" d="M50 4 L58 18 L42 18 Z" />
        <path class="solid" d="M26 12 L38 22 L22 26 Z" />
        <path class="solid" d="M74 12 L78 26 L62 22 Z" />
        <path class="line stone" d="M8 52 Q50 14 92 52 Q50 90 8 52 Z" stroke-width="3.5" />
        <circle class="line" cx="50" cy="52" r="15" stroke-width="3.5" />
      </g>
      <circle class="solid pupil" cx="50" cy="51" r="2.6" />
    </svg>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "theme-spinner": ThemeSpinner;
  }
}
