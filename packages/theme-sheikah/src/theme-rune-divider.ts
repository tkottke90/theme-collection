import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";
import { themeStyles } from "./generated/theme-styles.js";

/**
 * A thin circuit-line divider: a stone hairline that brightens toward glowing
 * node dots at both ends, with a rune triangle in the middle. Slot a short
 * label to put text in the middle instead of the triangle.
 */
@customElement("theme-rune-divider")
export class ThemeRuneDivider extends LitElement {
  static styles = [
    themeStyles,
    css`
      :host {
        display: block;
      }
      .divider {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }
      .line {
        flex: 1;
        height: 1px;
        background: linear-gradient(90deg, var(--color-brand-500), var(--color-stone-500));
        box-shadow: 0 0 6px color-mix(in srgb, var(--color-brand-500) 40%, transparent);
      }
      .line.end {
        background: linear-gradient(270deg, var(--color-brand-500), var(--color-stone-500));
      }
      .node {
        width: 0.4rem;
        height: 0.4rem;
        border-radius: 50%;
        background: var(--color-brand-500);
        box-shadow: 0 0 8px 1px var(--color-brand-500);
      }
      .glyph {
        width: 0.7rem;
        height: 0.6rem;
        background: var(--color-brand-500);
        clip-path: polygon(50% 0, 100% 100%, 0 100%);
        filter: drop-shadow(0 0 4px var(--color-brand-500));
      }
      slot {
        display: none;
      }
      :host([has-label]) slot {
        display: inline;
      }
      :host([has-label]) .glyph {
        display: none;
      }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute("role", "separator");
  }

  private onSlotChange(e: Event): void {
    const nodes = (e.target as HTMLSlotElement).assignedNodes();
    this.toggleAttribute(
      "has-label",
      nodes.some((n) => (n.textContent ?? "").trim() !== ""),
    );
  }

  render() {
    return html`<div class="divider">
      <span class="node"></span>
      <span class="line"></span>
      <span class="glyph"></span>
      <slot
        @slotchange=${this.onSlotChange}
        class="font-sans text-sm tracking-widest uppercase text-stone-300"
      ></slot>
      <span class="line end"></span>
      <span class="node"></span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "theme-rune-divider": ThemeRuneDivider;
  }
}
