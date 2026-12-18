import { svg } from "lit";

/**
 * Shared eye artwork, in a 100-wide coordinate space. The upper lid is the
 * quadratic curve M8 52 Q50 14 92 52 and the three lashes are triangles
 * placed along it: each sits on the lid's outward normal and is tilted to
 * match, so they fan out with the curve. Lashes and eye are one shape, and
 * `EYE_CENTRE_Y` is the vertical middle of that whole shape.
 */
export const EYE_OUTLINE = "M8 52 Q50 14 92 52 Q50 90 8 52 Z";

/** Vertical extent of lashes plus lower lid, and its centre. */
export const EYE_TOP = 14.0;
export const EYE_BOTTOM = 71.0;
export const EYE_CENTRE_Y = 42.5;

export const eyeLashes = svg`
  <path class="solid" d="M18.5 38.7 L27.3 33.9 L16.7 24.9 Z" />
  <path class="solid" d="M44.5 29.0 L55.5 29.0 L50.0 14.0 Z" />
  <path class="solid" d="M72.7 33.9 L81.5 38.7 L83.3 24.9 Z" />
`;
