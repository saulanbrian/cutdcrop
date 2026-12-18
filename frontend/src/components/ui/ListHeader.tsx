import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import FilterChips, { FilterChipOption } from "./FilterChips";
import ThemedText from "./ThemedText";

type ListHeaderProps<T extends string> = {
  title: string;
  meta: string;
  chips: FilterChipOption<T>[];
  filter: T;
  onFilterChange: (key: T) => void;
};

/** Title, count, and filter chips that sit at the top of a main tab list. */
function ListHeader<T extends string>({
  title,
  meta,
  chips,
  filter,
  onFilterChange,
}: ListHeaderProps<T>) {
  return (
    <View style={styles.root}>
      <View style={styles.titleRow}>
        <ThemedText variant="headlineLg">{title}</ThemedText>
        <ThemedText variant="monoMd" tone="secondary">
          {meta}
        </ThemedText>
      </View>
      <FilterChips options={chips} value={filter} onChange={onFilterChange} />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: {
    gap: theme.space.lg,
    marginBottom: theme.space.page,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: theme.space.sm,
  },
}));

export default ListHeader;
