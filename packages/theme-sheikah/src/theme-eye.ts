import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { themeStyles } from "./generated/theme-styles.js";

/**
 * The eye emblem: three crest triangles over an eye, drawn as thin glowing
 * line art. Pure SVG so it scales to any size and takes its colour from the
 * theme; `watching` makes the eye blink and its pupil look around, for loading or
 * "listening" states.
 */
@customElement("theme-eye")
export class ThemeEye extends LitElement {
  static styles = [
    themeStyles,
    css`
      :host {
        display: inline-block;
        line-height: 0;
      }
      svg {
        width: var(--eye-size, 4rem);
        height: auto;
        overflow: visible;
        color: var(--color-brand-500);
        filter: drop-shadow(0 0 5px color-mix(in srgb, var(--color-brand-500) 60%, transparent));
      }
      .line {
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .solid {
        fill: currentColor;
      }
      .stone {
        stroke: var(--color-stone-300);
      }
      .blink {
        transform-origin: 50px 52px;
      }
      :host([watching]) .blink {
        animation: eye-blink 3.5s ease-in-out infinite;
      }
      :host([watching]) .gaze {
        animation: eye-gaze 6s ease-in-out infinite;
      }
      @keyframes eye-blink {
        0%,
        90%,
        100% {
          transform: scaleY(1);
        }
        94% {
          transform: scaleY(0.06);
        }
      }
      @keyframes eye-gaze {
        0%,
        12% {
          transform: translate(0, 0);
        }
        22%,
        38% {
          transform: translate(-9px, 1px);
        }
        50%,
        64% {
          transform: translate(9px, 0);
        }
        76%,
        86% {
          transform: translate(1px, -3px);
        }
        100% {
          transform: translate(0, 0);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([watching]) .blink,
        :host([watching]) .gaze {
          animation: none;
        }
      }
    `,
  ];

  /** The accessible name. Leave empty to hide the emblem as decoration. */
  @property({ type: String }) label = "";
  @property({ type: Boolean, reflect: true }) watching = false;

  render() {
    const labelled = this.label !== "";
    return html`<svg
      viewBox="0 0 100 80"
      role=${labelled ? "img" : "presentation"}
      aria-label=${labelled ? this.label : ""}
      aria-hidden=${labelled ? "false" : "true"}
    >
      <path class="solid" d="M50 4 L58 18 L42 18 Z" />
      <path class="solid" d="M26 12 L38 22 L22 26 Z" />
      <path class="solid" d="M74 12 L78 26 L62 22 Z" />
      <g class="blink">
        <path class="line stone" d="M8 52 Q50 14 92 52 Q50 90 8 52 Z" />
        <g clip-path="url(#lid)">
          <g class="gaze">
            <circle class="line" cx="50" cy="52" r="15" />
            <circle class="solid" cx="50" cy="52" r="6" />
          </g>
        </g>
      </g>
      <path class="line stone" d="M50 67 L50 78" />
      <defs>
        <clipPath id="lid"><path d="M8 52 Q50 14 92 52 Q50 90 8 52 Z" /></clipPath>
      </defs>
    </svg>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "theme-eye": ThemeEye;
  }
}
