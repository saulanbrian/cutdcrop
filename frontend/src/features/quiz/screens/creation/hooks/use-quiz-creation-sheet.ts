import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import { useCallback, useRef } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useUnistyles } from "react-native-unistyles";

export function useQuizCreationSheet() {
  const router = useRouter();
  const { theme } = useUnistyles();
  const { top } = useSafeAreaInsets();
  const sheetRef = useRef<BottomSheetModal>(null);
  const presented = useRef(false);
  const suppressBackNav = useRef(false);

  const topInset = top + theme.space.md;

  const handleHostLayout = useCallback(() => {
    if (presented.current) return;
    presented.current = true;
    sheetRef.current?.present();
  }, []);

  const close = useCallback(() => sheetRef.current?.dismiss(), []);

  const handleDismiss = useCallback(() => {
    // Dismissing after creation must not trigger the route's back navigation.
    if (suppressBackNav.current) {
      suppressBackNav.current = false;
      return;
    }

    router.back();
  }, [router]);

  const handleCreated = useCallback(() => {
    suppressBackNav.current = true;
    sheetRef.current?.dismiss();
    router.replace("/creation-success/quiz");
  }, [router]);

  return {
    sheetRef,
    topInset,
    handleHostLayout,
    close,
    handleDismiss,
    handleCreated,
  };
}
