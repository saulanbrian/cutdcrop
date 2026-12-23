// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*"],
  },
  // The theme is the only place that may name a palette value or a raw color.
  // Everything else reads colors through `useUnistyles().theme.colors`.
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/theme/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "Literal[value=/^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]",
          message:
            "Use a theme color (theme.colors.*) instead of a hex literal.",
        },
      ],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "react-native",
              importNames: [
                "TouchableOpacity",
                "TouchableHighlight",
                "TouchableWithoutFeedback",
              ],
              message:
                "Use PressableSurface or ThemedButton from @/src/components/ui so presses animate and haptics fire.",
            },
          ],
          patterns: [
            {
              group: ["**/theme/colors", "@/src/theme/colors"],
              message:
                "Import palette values only inside src/theme; use theme.colors from useUnistyles elsewhere.",
            },
          ],
        },
      ],
    },
  },
  // Features must not import each other's internals or form import cycles.
  // Route files in src/app are the composition root and may import screens.
  {
    files: ["src/features/**/*.{ts,tsx}"],
    settings: {
      "import/resolver": {
        typescript: { project: "./tsconfig.json" },
      },
    },
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/src/features/*/components/*",
                "@/src/features/*/screens/*",
              ],
              message:
                "Import from @/src/features/<name> (the public surface), not a feature's internals.",
            },
          ],
        },
      ],
      "import/no-cycle": ["error", { ignoreExternal: true }],
    },
  },
]);
