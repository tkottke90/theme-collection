import { css, html, type TemplateResult } from "lit";

/**
 * The shared cut-corner "stone tablet" frame (technique-ladder rung 2).
 *
 * `clip-path` removes a regular CSS border, so the frame is three nested
 * boxes: `.frame` carries the glow (a `drop-shadow` filter, which is applied
 * after the clip so the glow follows the cut corners), `.frame-edge` is the
 * clipped line colour with 1px of padding, and `.frame-body` is the same
 * polygon with the cut shrunk by the line width, filled with the surface.
 *
 * Tune a frame per component with these custom properties on `.frame`:
 * `--cut`, `--frame-line`, `--frame-fill`, `--frame-glow`, `--frame-glow-alpha`.
 * Every colour defaults to a theme token; nothing here is a literal value.
 */
export const runeFrameCss = css`
  .frame {
    --cut: 0.75rem;
    --frame-line: var(--color-stone-500);
    --frame-fill: var(--color-surface);
    --frame-glow: var(--color-stone-100);
    --frame-glow-alpha: 22%;
    position: relative;
    filter: drop-shadow(
      0 0 5px color-mix(in srgb, var(--frame-glow) var(--frame-glow-alpha), transparent)
    );
    transition: filter 0.2s ease;
  }
  .frame-edge {
    padding: 1px;
    background: var(--frame-line);
    clip-path: polygon(
      var(--cut) 0,
      calc(100% - var(--cut)) 0,
      100% var(--cut),
      100% calc(100% - var(--cut)),
      calc(100% - var(--cut)) 100%,
      var(--cut) 100%,
      0 calc(100% - var(--cut)),
      0 var(--cut)
    );
  }
  .frame-body {
    --cut-inner: calc(var(--cut) - 0.41px);
    position: relative;
    background: var(--frame-fill);
    clip-path: polygon(
      var(--cut-inner) 0,
      calc(100% - var(--cut-inner)) 0,
      100% var(--cut-inner),
      100% calc(100% - var(--cut-inner)),
      calc(100% - var(--cut-inner)) 100%,
      var(--cut-inner) 100%,
      0 calc(100% - var(--cut-inner)),
      0 var(--cut-inner)
    );
  }
`;

/** Wraps `content` in the three frame boxes; `bodyClass` is for padding and layout. */
export function runeFrame(content: TemplateResult, bodyClass = ""): TemplateResult {
  return html`<div class="frame">
    <div class="frame-edge"><div class="frame-body ${bodyClass}">${content}</div></div>
  </div>`;
}
