import Animated from "react-native-reanimated";
import { FloatingActionButton } from "@/src/components/ui";
import type { TabBarAction } from "./types";
import type { useActionSwap } from "./use-action-swap";

type TabBarActionButtonProps = {
  action: TabBarAction;
  onPress: () => void;
  style: ReturnType<typeof useActionSwap>["style"];
};

/** The create button beside the bar, with the swap animation applied. */
function TabBarActionButton({
  action,
  onPress,
  style,
}: TabBarActionButtonProps) {
  return (
    <Animated.View style={style}>
      <FloatingActionButton
        label={action.label}
        icon={action.icon}
        onPress={onPress}
      />
    </Animated.View>
  );
}

export default TabBarActionButton;
