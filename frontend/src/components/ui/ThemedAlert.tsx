import { Dimensions, Modal, ModalProps, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import ThemedText from "./ThemedText";
import ThemedView from "./ThemedView";
import ThemedButton from "./ThemedButton";


type AlertAction = {
  title: string;
  onDispatch: () => void
}

type Actions = {
  primaryAction: AlertAction & {
    warning?: boolean;
    isPending?: boolean;
  };
  secondaryAction?: AlertAction
}

type ThemedAlertProps = Omit<ModalProps, 'children'> & {
  title?: string;
  text: string;
} & Actions

function ThemedAlert({
  title,
  text,
  primaryAction,
  secondaryAction,
  ...props
}: ThemedAlertProps) {

  const { theme } = useUnistyles()

  return (
    <Modal
      transparent
      navigationBarTranslucent
      statusBarTranslucent
      animationType={"fade"}
      {...props}
    >
      <View style={[styles.container, { backgroundColor: theme.colors.scrim }]}>
        <ThemedView style={styles.card} level="raised">
          <View style={styles.textsContainer}>
            {title && (
              <ThemedText variant="title3">
                {title}
              </ThemedText>
            )}
            <ThemedText variant="subhead" tone="secondary">
              {text}
            </ThemedText>
          </View>
          <View style={styles.actionsContainer}>
            <ThemedButton
              title={primaryAction.isPending ? undefined : primaryAction.title}
              variant={primaryAction.warning ? "destructive" : "primary"}
              loading={primaryAction.isPending}
              disabled={primaryAction.isPending}
              onPress={primaryAction.onDispatch}
              style={styles.action}
            />
            {secondaryAction && (
              <ThemedButton
                title={secondaryAction.title}
                variant="ghost"
                onPress={secondaryAction.onDispatch}
                style={styles.action}
              />
            )}
          </View>
        </ThemedView>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: Math.min(Dimensions.get("screen").width * 0.85, 360),
    padding: theme.space.xl,
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
    gap: theme.space.xl,
    boxShadow: theme.elevation.overlay,
  },
  textsContainer: {
    gap: theme.space.sm
  },
  actionsContainer: {
    flexDirection: "row-reverse",
    gap: theme.space.sm,
    alignItems: "center",
  },
  action: {
    flex: 1,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.sm,
  },
}))

export default ThemedAlert
