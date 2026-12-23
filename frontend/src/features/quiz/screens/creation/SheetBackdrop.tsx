import { type BottomSheetBackdropProps } from "@gorhom/bottom-sheet";
import { BlurView } from "expo-blur";
import { Pressable, StyleSheet as NativeStyleSheet, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";
import { StyleSheet } from "react-native-unistyles";

type SheetBackdropProps = {
  animatedIndex: BottomSheetBackdropProps["animatedIndex"];
  onDismiss: () => void;
};

/** Custom backdrop keeps the blur/scrim fade independent of @gorhom/bottom-sheet's web-only backdrop deps. */
function SheetBackdrop({ animatedIndex, onDismiss }: SheetBackdropProps) {
  const opacity = useAnimatedStyle(() => ({
    opacity: interpolate(
      animatedIndex.value,
      [-1, 0],
      [0, 1],
      Extrapolation.CLAMP,
    ),
  }));

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[NativeStyleSheet.absoluteFill, opacity]}
    >
      <Pressable onPress={onDismiss} style={NativeStyleSheet.absoluteFill} />
      <BlurView
        intensity={8}
        pointerEvents="none"
        style={NativeStyleSheet.absoluteFill}
        tint="dark"
      />
      <View
        pointerEvents="none"
        style={[NativeStyleSheet.absoluteFill, styles.backdropScrim]}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create((theme) => ({
  backdropScrim: {
    backgroundColor: theme.colors.scrim,
  },
}));

export default SheetBackdrop;
