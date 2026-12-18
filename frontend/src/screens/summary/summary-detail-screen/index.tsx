import { useGetSummary } from "@/src/api/queries/summary";
import { LoadingScreen, ThemedScreen } from "@/src/components/ui";
import { SummaryStackParamList } from "@/src/navigation/summary/types";
import { RouteProp, useRoute } from "@react-navigation/native";
import { Suspense, useMemo } from "react";
import { ScrollView } from "react-native";
import Markdown, { MarkdownProps } from "react-native-markdown-display";
import { StyleSheet } from "react-native-unistyles";

type SummaryDetailRouteProp = RouteProp<SummaryStackParamList, "SummaryDetail">;

function SummaryDetailScreen() {
  const {
    params: { id },
  } = useRoute<SummaryDetailRouteProp>();

  return (
    <ThemedScreen style={styles.screen}>
      <Suspense fallback={<LoadingScreen />}>
        <Content id={id} />
      </Suspense>
    </ThemedScreen>
  );
}

function Content({ id }: { id: string }) {
  const { data } = useGetSummary(id);

  const processedContent = useMemo(() => {
    return data.content
      ?.split(/\r?\n/)
      .filter((line) => line.trim() !== "---")
      .join("\n");
  }, [data]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <Markdown style={mdStyle as MarkdownProps["style"]}>
        {processedContent}
      </Markdown>
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    paddingHorizontal: 0,
  },
  content: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.sm,
    paddingBottom: theme.space.xxxl,
  },
}));

const mdStyle = StyleSheet.create((theme) => ({
  body: {
    ...theme.type.body,
    color: theme.colors.onSurface,
  },
  heading1: {
    ...theme.type.title1,
    color: theme.colors.onSurface,
    marginTop: theme.space.xl,
    marginBottom: theme.space.md,
  },
  heading2: {
    ...theme.type.title2,
    color: theme.colors.onSurface,
    marginTop: theme.space.xl,
    marginBottom: theme.space.md,
  },
  heading3: {
    ...theme.type.title3,
    color: theme.colors.onSurface,
    marginTop: theme.space.lg,
    marginBottom: theme.space.sm,
  },
  heading4: {
    ...theme.type.headline,
    color: theme.colors.onSurface,
    marginTop: theme.space.lg,
    marginBottom: theme.space.sm,
  },
  heading5: {
    ...theme.type.headline,
    color: theme.colors.onSurfaceVariant,
    marginTop: theme.space.md,
    marginBottom: theme.space.xs,
  },
  heading6: {
    ...theme.type.overline,
    color: theme.colors.onSurfaceVariant,
    marginTop: theme.space.md,
    marginBottom: theme.space.xs,
  },
  strong: {
    ...theme.type.labelLg,
  },
  em: {
    fontStyle: "italic",
  },
  link: {
    color: theme.colors.primary,
    textDecorationLine: "underline",
  },
  list_item: {
    ...theme.type.body,
    color: theme.colors.onSurface,
    marginVertical: theme.space.xs,
    paddingLeft: theme.space.md,
  },
  blockquote: {
    backgroundColor: theme.colors.surfaceContainerLow,
    borderLeftWidth: theme.border.thick,
    borderLeftColor: theme.colors.outline,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md,
    marginVertical: theme.space.md,
    color: theme.colors.onSurfaceVariant,
    fontStyle: "italic",
  },
  code_inline: {
    backgroundColor: theme.colors.surfaceContainerLow,
    color: theme.colors.onSurface,
    borderRadius: theme.radius.xs,
    paddingHorizontal: theme.space.xs,
    fontFamily: "monospace",
  },
  fence: {
    backgroundColor: theme.colors.surfaceContainerLow,
    color: theme.colors.onSurface,
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.outlineVariant,
    borderRadius: theme.radius.sm,
    padding: theme.space.md,
    marginVertical: theme.space.md,
    fontFamily: "monospace",
  },
  image: {
    marginVertical: theme.space.md,
    borderRadius: theme.radius.md,
  },
  hr: {
    backgroundColor: theme.colors.outlineVariant,
    height: theme.border.hairline,
    marginVertical: theme.space.lg,
  },
}));

export default SummaryDetailScreen;
