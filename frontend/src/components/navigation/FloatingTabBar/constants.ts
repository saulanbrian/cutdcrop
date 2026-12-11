import { Easing } from "react-native-reanimated";
import { easing } from "@/src/theme";

/** Height of the pill that holds the tabs. */
export const TAB_BAR_HEIGHT = 64;

/** Routes where the bar shows; any deeper route hides it. */
export const TAB_BAR_ROOT_ROUTES = ["SummaryList", "QuizList"];

export const EASE_OUT = Easing.bezier(...easing.out);

/** The outgoing button shrinks to this before the next one grows in. */
export const ACTION_SCALE_OUT = 0.85;
