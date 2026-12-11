import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { FloatingActionButton } from "@/src/components/ui";
import type { TabBarAction } from "./types";

type TabBarActionButtonProps = {
  action: TabBarAction;
  onPress: () => void;
  style: ReturnType<typeof useAnimatedStyle>;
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
