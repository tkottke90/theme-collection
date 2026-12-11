import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { runeFrameCss } from "./rune-frame-css.js";
import { themeStyles } from "./generated/theme-styles.js";

export type BlockquoteType =
  | "info"
  | "tip"
  | "question"
  | "success"
  | "warning"
  | "failure"
  | "danger"
  | "bug"
  | "example"
  | "quote";

const LABELS: Record<BlockquoteType, string> = {
  info: "Info",
  tip: "Tip",
  question: "Question",
  success: "Success",
  warning: "Warning",
  failure: "Failure",
  danger: "Danger",
  bug: "Bug",
  example: "Example",
  quote: "Quote",
};

/** Each type tints the frame line, glow and fill from its own colour token. */
const ACCENT_STYLES: Record<BlockquoteType, string> = {
  info: "--frame-line: var(--color-info-500); --frame-glow: var(--color-info-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-info-500) 9%, var(--color-surface))",
  tip: "--frame-line: var(--color-tip-500); --frame-glow: var(--color-tip-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-tip-500) 9%, var(--color-surface))",
  question:
    "--frame-line: var(--color-question-500); --frame-glow: var(--color-question-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-question-500) 9%, var(--color-surface))",
  success:
    "--frame-line: var(--color-success-500); --frame-glow: var(--color-success-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-success-500) 9%, var(--color-surface))",
  warning:
    "--frame-line: var(--color-warning-500); --frame-glow: var(--color-warning-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-warning-500) 9%, var(--color-surface))",
  failure:
    "--frame-line: var(--color-failure-500); --frame-glow: var(--color-failure-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-failure-500) 9%, var(--color-surface))",
  danger:
    "--frame-line: var(--color-danger-500); --frame-glow: var(--color-danger-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-danger-500) 9%, var(--color-surface))",
  bug: "--frame-line: var(--color-bug-500); --frame-glow: var(--color-bug-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-bug-500) 9%, var(--color-surface))",
  example:
    "--frame-line: var(--color-example-500); --frame-glow: var(--color-example-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-example-500) 9%, var(--color-surface))",
  quote:
    "--frame-line: var(--color-quote-500); --frame-glow: var(--color-quote-500); --frame-glow-alpha: 40%; --frame-fill: color-mix(in srgb, var(--color-quote-500) 9%, var(--color-surface))",
};

const ACCENT_TEXT_CLASSES: Record<BlockquoteType, string> = {
  info: "text-info-500",
  tip: "text-tip-500",
  question: "text-question-500",
  success: "text-success-500",
  warning: "text-warning-500",
  failure: "text-failure-500",
  danger: "text-danger-500",
  bug: "text-bug-500",
  example: "text-example-500",
  quote: "text-quote-500",
};

@customElement("theme-blockquote")
export class ThemeBlockquote extends LitElement {
  static styles = [themeStyles, runeFrameCss];

  @property({ type: String, reflect: true }) type: BlockquoteType = "info";

  render() {
    return html`<div class="frame" style=${ACCENT_STYLES[this.type]}>
      <div class="frame-edge">
        <blockquote class="frame-body m-0 font-sans px-4 py-3 text-text">
          <span class="label block font-semibold mb-1 ${ACCENT_TEXT_CLASSES[this.type]}"
            >${LABELS[this.type]}</span
          >
          <slot></slot>
        </blockquote>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "theme-blockquote": ThemeBlockquote;
  }
}
