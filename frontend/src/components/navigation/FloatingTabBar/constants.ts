import { Easing } from "react-native-reanimated";
import { easing } from "@/src/theme";
import type { TabBarAction, TabName } from "./types";

/** Height of the docked bar: 12 top pad + 56 action button + 12 bottom pad. */
export const TAB_BAR_HEIGHT = 80;

export const TAB_ACTIONS: Record<TabName, TabBarAction> = {
  summary: { label: "Summarize", icon: "add", href: "/summary/create" },
  quiz: { label: "New quiz", icon: "sparkles", href: "/quiz/create" },
};

export const EASE_OUT = Easing.bezier(...easing.out);

/** The outgoing button shrinks to this before the next one grows in. */
export const ACTION_SCALE_OUT = 0.85;
