import { View, StyleSheet, Text, Pressable } from "react-native";

interface IProps {
  shouldDisable: boolean;
  onSubmit: () => void;
  buttonText?: string;
}

export default function FormFooter({
  shouldDisable,
  onSubmit,
  buttonText = "Continue",
}: IProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.signInButton}
        disabled={shouldDisable}
        onPress={onSubmit}>
        <Text style={styles.signInButtonText}>{buttonText}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    marginBottom: 16,
  },
  signInButton: {
    backgroundColor: "#3A86FF",
    paddingHorizontal: 12,
    paddingVertical: 16,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  signInButtonText: {
    color: "#f9f9f9",
    fontSize: 16,
    fontWeight: "600",
  },
});
