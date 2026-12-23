import { Summary } from "@/src/api/types/summary";
import { ThemedButton, ThemedText } from "@/src/components/ui";
import { SummaryBase } from "@/src/features/summary";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type SummaryPickerProps = {
  summaries: Summary[];
  selectedSummaryId?: string;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  onSelectSummary: (summary: Summary) => void;
};

function SummaryPicker({
  summaries,
  selectedSummaryId,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  onSelectSummary,
}: SummaryPickerProps) {
  const router = useRouter();
  const { theme } = useUnistyles();

  return (
    <BottomSheetFlatList
      data={summaries}
      keyExtractor={(summary) => summary.id}
      renderItem={({ item }) => (
        <SummaryOption
          selected={item.id === selectedSummaryId}
          summary={item}
          onPress={() => onSelectSummary(item)}
        />
      )}
      ItemSeparatorComponent={SummaryDivider}
      ListEmptyComponent={
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <MaterialIcons
              name="menu-book"
              size={theme.size.icon.lg}
              color={theme.colors.primary}
            />
          </View>
          <ThemedText variant="titleMd">No ready summaries yet</ThemedText>
          <ThemedText
            variant="bodySm"
            tone="secondary"
            style={styles.emptyHint}
          >
            Summarize a PDF or study note first, then come back here to generate
            a quiz.
          </ThemedText>
          <ThemedButton
            variant="with-icon"
            icon={
              <MaterialIcons
                name="menu-book"
                size={theme.size.icon.md}
                color={theme.colors.onPrimary}
              />
            }
            title="Go to Summaries"
            onPress={() => router.dismissTo("/summary")}
          />
        </View>
      }
      ListFooterComponent={
        hasNextPage && isFetchingNextPage ? (
          <ActivityIndicator color={theme.colors.primary} />
        ) : undefined
      }
      onEndReached={onLoadMore}
      onEndReachedThreshold={0.4}
      showsVerticalScrollIndicator={false}
      style={styles.list}
    />
  );
}

function SummaryDivider() {
  return <View style={styles.divider} />;
}

type SummaryOptionProps = {
  selected: boolean;
  summary: Summary;
  onPress: () => void;
};

function SummaryOption({ selected, summary, onPress }: SummaryOptionProps) {
  const { theme } = useUnistyles();

  return (
    <SummaryBase
      summary={summary}
      radio
      selected={selected}
      accessibilityLabel={`${summary.title}, ready for a quiz`}
      haptic="selection"
      onPress={onPress}
      overlayRadius={theme.radius.md}
      pressStyle={[styles.option, selected && styles.selectedOption]}
      style={styles.optionBase}
      rowStyle={styles.optionRow}
      trailing={
        <View
          style={[
            styles.check,
            selected ? styles.selectedCheck : styles.unselectedCheck,
          ]}
        >
          {selected ? (
            <MaterialIcons
              color={theme.colors.onPrimary}
              name="check"
              size={theme.size.icon.sm}
            />
          ) : null}
        </View>
      }
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  list: {
    flex: 1,
    minHeight: 0,
  },
  emptyState: {
    alignItems: "center",
    gap: theme.space.md,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xl,
  },
  emptyIcon: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.radius.tile,
    height: theme.size.control.md,
    justifyContent: "center",
    width: theme.size.control.md,
  },
  emptyHint: {
    maxWidth: 240,
    textAlign: "center",
  },
  option: {
    borderRadius: theme.radius.md,
  },
  selectedOption: {
    backgroundColor: theme.colors.primarySoft,
  },
  optionBase: {
    flex: 1,
  },
  optionRow: {
    alignItems: "center",
  },
  check: {
    alignItems: "center",
    borderRadius: theme.radius.full,
    height: theme.size.icon.lg,
    justifyContent: "center",
    width: theme.size.icon.lg,
  },
  selectedCheck: {
    backgroundColor: theme.colors.primary,
  },
  unselectedCheck: {
    borderColor: theme.colors.outlineVariant,
    borderWidth: theme.border.outline,
  },
  divider: {
    backgroundColor: theme.colors.outlineVariant,
    height: theme.border.hairline,
  },
}));

export default SummaryPicker;
