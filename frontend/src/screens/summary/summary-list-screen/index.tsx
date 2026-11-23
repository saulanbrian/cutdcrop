import { LoadingScreen, ThemedScreen, ThemedButton } from "@/src/components/ui";
import { SummaryStackParamList } from "@/src/navigation/summary/types";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Suspense, useCallback } from "react";
import { StyleSheet } from "react-native-unistyles";
import SummaryList from "@/src/components/summary/SummaryList";
import { View } from "react-native";

function SummaryListScreen() {
  const navigation = useNavigation<NavigationProp<SummaryStackParamList>>();

  const handlePress = useCallback(() => {
    navigation.navigate("SummaryCreation");
  }, [navigation]);

  return (
    <ThemedScreen style={styles.screen}>
      <Suspense fallback={<LoadingScreen />}>
        <SummaryList />
      </Suspense>
      <View style={styles.fabShadow}>
        <ThemedButton
          title={"Summarize"}
          style={styles.fab}
          onPress={handlePress}
        />
      </View>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    paddingHorizontal: 0,
  },
  fabShadow: {
    position: "absolute",
    bottom: theme.space.xl,
    right: theme.space.lg,
    borderRadius: theme.radius.full,
    boxShadow: theme.elevation.raised,
  },
  fab: {
    borderRadius: theme.radius.full,
    paddingHorizontal: theme.space.xl,
  },
}));

export default SummaryListScreen;
