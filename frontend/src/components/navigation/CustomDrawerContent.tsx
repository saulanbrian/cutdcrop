import { StyleSheet, useUnistyles } from "react-native-unistyles";
import UserCard from "./UserCard";
import { DrawerContentComponentProps, DrawerItemList } from "@react-navigation/drawer";
import Constants from "expo-constants";
import { ScrollView, View } from "react-native";
import { ThemedText, ThemedView, ThemedAlert, PressableScale } from "@/src/components/ui"
import { useCallback, useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { useAuth } from "@/src/api/hooks/auth/use-auth"

function CustomDrawerContent(props: DrawerContentComponentProps) {

  return (
    <ThemedView style={styles.container} level="surface">
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <UserCard style={styles.userCard} />
        <DrawerItemList {...props} />
        <Footer />
        <LogoutButton />
      </ScrollView>
    </ThemedView>
  )
}


const LogoutButton = () => {

  const { theme } = useUnistyles()
  const [modalVisible, setModalVisible] = useState(false)
  const { signOut } = useAuth()

  const handlePress = useCallback(() => {
    setModalVisible(true)
  }, [])

  return (
    <View>
      <PressableScale
        accessibilityRole="button"
        haptic="impact"
        onPress={handlePress}
        style={styles.logoutBtn}
      >
        <FontAwesome
          name={"arrow-left"}
          color={theme.colors.danger}
          size={theme.size.icon.md}
        />
        <ThemedText
          variant="headline"
          tone="danger"
          style={styles.logoutText}
        >
          Log out
        </ThemedText>
      </PressableScale>
      <ThemedAlert
        visible={modalVisible}
        title="Sign out"
        text="You can sign back in at any time."
        primaryAction={{
          onDispatch: signOut,
          title: "Sign out",
          warning: true
        }}
        secondaryAction={{
          onDispatch: () => setModalVisible(false),
          title: "Cancel"
        }}
      />
    </View>
  )
}

const Footer = () => {
  return (
    <View style={styles.footer}>
      <ThemedText variant="caption" tone="tertiary">
        Cut D&apos; Crop v2.0.0
      </ThemedText>
      <ThemedText variant="caption" tone="tertiary">
        © 2026 | Brian Saulan
      </ThemedText>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight,
  },
  logoutBtn: {
    flexDirection: "row",
    gap: theme.space.sm,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md,
    minHeight: theme.size.hit,
    borderRadius: theme.radius.md,
    alignItems: "center"
  },
  logoutText: {
    letterSpacing: 0.5
  },
  footer: {
    marginTop: "auto",
    gap: theme.space.xxs,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.lg,
  },
  scrollView: {
    flex: 1,
    flexGrow: 1,
  },
  scrollContent: {
    flex: 1,
    padding: theme.space.md,
  },
  userCard: {
    marginBottom: theme.space.lg
  }
}))

export default CustomDrawerContent
