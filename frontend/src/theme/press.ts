// Press feedback values live outside the themes: they are identical in light and
// dark, and Reanimated reads them from worklets.
export const press = {
  scale: {
    button: 0.97,
    icon: 0.92,
    row: 0.985,
  },
  spring: { damping: 18, stiffness: 320, mass: 0.6 },
  release: { damping: 22, stiffness: 240, mass: 0.6 },
} as const
