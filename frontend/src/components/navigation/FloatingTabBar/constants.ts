import { Easing } from "react-native-reanimated";
import { easing } from "@/src/theme";

/** Height of the docked bar: 12 top pad + 56 action button + 12 bottom pad. */
export const TAB_BAR_HEIGHT = 80;

/** Routes where the bar shows; any deeper route hides it. */
export const TAB_BAR_ROOT_ROUTES = ["SummaryList", "QuizList"];

export const EASE_OUT = Easing.bezier(...easing.out);

/** The outgoing button shrinks to this before the next one grows in. */
export const ACTION_SCALE_OUT = 0.85;
