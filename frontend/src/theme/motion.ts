export const motion = {
  fast: 150,
  base: 250,
  slow: 400,
} as const

/**
 * Strong UI curves. `out` for anything entering or leaving, `inOut` for
 * something moving across the screen. Never ease-in on UI: it starts slow at
 * the moment the user is watching.
 */
export const easing = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
} as const
