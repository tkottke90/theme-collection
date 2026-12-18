import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { EYE_CENTRE_Y, EYE_OUTLINE, eyeLashes } from "./eye-art.js";
import { themeStyles } from "./generated/theme-styles.js";

/**
 * A loading spinner: the eye emblem at the centre of two counter-rotating
 * rune rings, with a glowing node orbiting the outer one. The eye blinks and
 * its pupil looks around. Announces itself as a status region named by `label`.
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
      /* Percent origins track the drawing as it scales; px origins don't. The
         rings and orbit spin about the middle of the 100x100 view box. */
      .outer,
      .inner,
      .orbit {
        transform-origin: 50% 50%;
      }
      /* The lid's own box is centred on the eye, so fill-box closes it on the lid line. */
      .blink {
        transform-box: fill-box;
        transform-origin: 50% 50%;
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
      .blink {
        animation: blink 3.5s ease-in-out infinite;
      }
      .gaze {
        animation: gaze 6s ease-in-out infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      /* A quick close and open, then a long pause. */
      @keyframes blink {
        0%,
        90%,
        100% {
          transform: scaleY(1);
        }
        94% {
          transform: scaleY(0.06);
        }
      }
      /* The pupil and iris wander: centre, left, right, up, back to centre. */
      @keyframes gaze {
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
        .outer,
        .inner,
        .orbit,
        .blink,
        .gaze {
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
      <g transform="translate(50 50) scale(0.42) translate(-50 -${EYE_CENTRE_Y})">
        ${eyeLashes}
        <g class="blink">
          <path class="line stone" d=${EYE_OUTLINE} stroke-width="3.5" />
          <g clip-path="url(#lid)">
            <g class="gaze">
              <circle class="line" cx="50" cy="52" r="15" stroke-width="3.5" />
              <circle class="solid" cx="50" cy="52" r="6" />
            </g>
          </g>
        </g>
      </g>
      <defs>
        <clipPath id="lid"><path d=${EYE_OUTLINE} /></clipPath>
      </defs>
    </svg>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "theme-spinner": ThemeSpinner;
  }
}
