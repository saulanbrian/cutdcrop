import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Image } from "expo-image";
import { ActivityIndicator, View } from "react-native";
import extractMonthAndDay from "@/src/utils/extract-month-and-day";
import React, { useMemo } from "react";
import { ThemedText, ThemedView } from "@/src/components/ui";
import { useSummary } from "@/src/context/summary/SummaryContext";
import { supabase } from "@/supabase/client";
import { Ionicons } from "@expo/vector-icons";


function SummaryCardBase() {

  const {
    status,
    cover_url,
  } = useSummary()

  const { theme } = useUnistyles()

  const publicCoverUrl = useMemo(() => {
    if (!cover_url) return null
    const { data } = supabase.storage
      .from("summary_bucket")
      .getPublicUrl(cover_url)
    return data.publicUrl
  }, [cover_url])

  return (
    <ThemedView style={styles.container} level="raised">
      {status === "pending" && <View style={styles.overlay} />}
      {publicCoverUrl ? (
        <Image
          source={{ uri: publicCoverUrl }}
          style={styles.image}
          contentFit={"cover"}
          cachePolicy={"memory-disk"}
        />
      ) : (
        // No cover: a plain document mark, not the app logo. A card without a
        // picture should not look like the app itself.
        <View style={styles.coverPlaceholder}>
          <Ionicons
            name="document-text-outline"
            size={theme.size.icon.lg}
            color={theme.colors.textTertiary}
          />
        </View>
      )}
      <Details />
    </ThemedView>
  )
}


const Details = () => {

  const { title } = useSummary()

  return (
    <View style={styles.detailsContainer}>
      <ThemedText
        variant="headline"
        numberOfLines={1}
      >
        {title}
      </ThemedText>
      <DescriptionContainer />
      <StatusAndDate />
    </View>
  )
}

const DescriptionContainer = () => {

  const { description } = useSummary()

  return (
    <ThemedText
      tone="secondary"
      variant="subhead"
      numberOfLines={2}
    >
      {description ?? "No description provided"}
    </ThemedText>
  )
}


const StatusAndDate = () => {

  const { created_at, status } = useSummary()

  const { theme } = useUnistyles()
  styles.useVariants({ status })

  const statusText = useMemo(() => {
    switch (status) {
      case "pending":
        return "preparing summary"
      case "success":
        return "ready to view"
      case "error":
        return "summarization failed"
    }
  }, [status])

  return (
    <View style={styles.statusAndDateContainer}>
      {status === "pending"
        ? <ActivityIndicator size={"small"} color={theme.colors.brand} />
        : <View style={styles.statusIndicator} />
      }
      <ThemedText variant="caption" tone="secondary">
        {statusText}
      </ThemedText>
      <ThemedText variant="caption" tone="tertiary" style={styles.date}>
        {extractMonthAndDay(created_at)}
      </ThemedText>
    </View>
  )
}


const styles = StyleSheet.create(theme => ({
  container: {
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
    padding: theme.space.md,
    flexDirection: "row",
    gap: theme.space.md,
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.border,
    boxShadow: theme.elevation.card,
    overflow: "hidden",
  },
  date: {
    marginLeft: "auto"
  },
  detailsContainer: {
    flex: 1,
    paddingVertical: theme.space.xs,
    gap: theme.space.xs,
  },
  image: {
    width: 64,
    aspectRatio: 3 / 4,
    borderRadius: theme.radius.md,
  },
  coverPlaceholder: {
    width: 64,
    aspectRatio: 3 / 4,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.surface,
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.border,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.disabledOverlay,
    borderRadius: theme.radius.lg,
    zIndex: 1,
  },
  statusAndDateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.sm,
    marginTop: "auto",
  },
  statusIndicator: {
    height: theme.size.dot.sm,
    width: theme.size.dot.sm,
    borderRadius: theme.radius.full,
    variants: {
      status: {
        error: {
          backgroundColor: theme.colors.danger
        },
        pending: {
          backgroundColor: theme.colors.warning
        },
        success: {
          backgroundColor: theme.colors.success
        },
      }
    }
  },
}))


export default SummaryCardBase
