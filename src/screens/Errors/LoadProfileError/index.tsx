// components/shared/ProfileLoadError.tsx
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  message?: string;
  onRetry: () => void;
  onSignOut: () => void;
};

export default function ProfileLoadError({
  message = "We couldn't load your profile.",
  onRetry,
  onSignOut,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.message}>{message}</Text>
      <Text style={styles.hint}>Check your connection and try again.</Text>

      <Pressable
        style={[styles.button, styles.primary]}
        onPress={onRetry}
        accessibilityRole="button"
        testID="retry-btn">
        <Text style={styles.primaryText}>Try again</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={onSignOut}
        accessibilityRole="button"
        testID="signout-btn">
        <Text style={styles.secondaryText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 12,
  },
  title: { fontSize: 22, fontWeight: "600" },
  message: { fontSize: 16, textAlign: "center" },
  hint: { fontSize: 14, textAlign: "center", opacity: 0.7 },
  button: {
    minWidth: 200,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  primary: { backgroundColor: "#2563eb" },
  primaryText: { color: "#fff", fontWeight: "600" },
  secondaryText: { fontWeight: "600" },
});
