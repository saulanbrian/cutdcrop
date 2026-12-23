import { Easing } from "react-native-reanimated";
import { easing } from "@/src/theme";
import type { TabBarAction, TabName } from "./types";

/** Height of the docked bar: 8 top pad + 48 action button + 8 bottom pad. */
export const TAB_BAR_HEIGHT = 64;

export const TAB_ACTIONS: Record<TabName, TabBarAction> = {
  summary: { label: "Summarize", icon: "add", href: "/summary/create" },
  quiz: { label: "New quiz", icon: "auto-awesome", href: "/quiz-create" },
};

export const EASE_OUT = Easing.bezier(...easing.out);

/** The outgoing button shrinks to this before the next one grows in. */
export const ACTION_SCALE_OUT = 0.85;
