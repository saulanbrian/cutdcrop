import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Ionicons } from "@expo/vector-icons";
import { ThemedText } from "@/src/components/ui";
import { Summary } from "@/src/api/types/summary";
import extractMonthAndDay from "@/src/utils/extract-month-and-day";

function SummaryCard({ title, description, created_at, status }: Summary) {
  const { theme } = useUnistyles();

  return (
    <View style={styles.card}>
      {status === "pending" && <View style={styles.overlay} />}
      <View style={styles.iconTile}>
        <Ionicons
          name="book-outline"
          size={theme.size.icon.md}
          color={theme.colors.primary}
        />
      </View>
      <View style={styles.details}>
        <View style={styles.titleRow}>
          <ThemedText variant="titleLg" numberOfLines={1} style={styles.title}>
            {title}
          </ThemedText>
          <ThemedText variant="monoMd" tone="secondary">
            {extractMonthAndDay(created_at)}
          </ThemedText>
        </View>
        <ThemedText variant="bodyMd" tone="secondary" numberOfLines={3}>
          {description ?? "No description provided"}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  card: {
    borderRadius: theme.radius.card,
    padding: theme.space.page,
    backgroundColor: theme.colors.surfaceContainerLowest,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.space.sm,
    overflow: "hidden",
  },
  iconTile: {
    width: theme.size.cardIcon,
    height: theme.size.cardIcon,
    borderRadius: theme.radius.tile,
    backgroundColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    flex: 1,
    gap: theme.space.xs,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: theme.space.sm,
  },
  title: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.disabledOverlay,
    zIndex: 1,
  },
}));

export default SummaryCard;
