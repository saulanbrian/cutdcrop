import type { Href } from "expo-router";
import type { FloatingActionButtonProps } from "@/src/components/ui";

export type TabName = "summary" | "quiz";

export type TabBarAction = {
  label: string;
  icon: NonNullable<FloatingActionButtonProps["icon"]>;
  /** File-based route this action opens. */
  href: Href;
};
