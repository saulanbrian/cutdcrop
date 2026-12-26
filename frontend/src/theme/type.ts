import { TextStyle } from "react-native";

export const type = {
  wordmark: {
    fontFamily: "InstrumentSerif-Regular",
    fontSize: 24,
    lineHeight: 28,
    fontWeight: "400",
    letterSpacing: -0.24,
  },
  headlineLg: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.25,
  },
  headlineMd: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  titleLg: {
    fontFamily: "PlusJakartaSans-SemiBold",
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.1,
  },
  titleMd: {
    fontFamily: "PlusJakartaSans-SemiBold",
    fontSize: 16,
    lineHeight: 22,
  },
  bodyMd: {
    fontFamily: "InstrumentSans-Regular",
    fontSize: 14,
    lineHeight: 20,
  },
  bodySm: {
    fontFamily: "InstrumentSans-Regular",
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  labelLg: {
    fontFamily: "InstrumentSans-SemiBold",
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelMd: {
    fontFamily: "InstrumentSans-SemiBold",
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  monoMd: {
    fontFamily: "SourceCodePro-SemiBold",
    fontSize: 13,
    lineHeight: 18,
  },
  hero: { fontSize: 96, lineHeight: 104, fontWeight: "800", letterSpacing: -2 },
  display: {
    fontSize: 40,
    lineHeight: 48,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  title1: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  title2: { fontSize: 22, lineHeight: 28, fontWeight: "700" },
  title3: { fontSize: 20, lineHeight: 26, fontWeight: "600" },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: "600" },
  body: { fontSize: 16, lineHeight: 24, fontWeight: "400" },
  subhead: { fontSize: 15, lineHeight: 20, fontWeight: "400" },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: "500" },
  overline: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "600",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
} as const satisfies Record<string, TextStyle>;

export type TypeVariant = keyof typeof type;
