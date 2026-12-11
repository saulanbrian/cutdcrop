import type { FloatingActionButtonProps } from "@/src/components/ui";

export type TabBarAction = {
  label: string;
  icon: NonNullable<FloatingActionButtonProps["icon"]>;
  /** Nested route inside this tab's stack. */
  route: string;
};
