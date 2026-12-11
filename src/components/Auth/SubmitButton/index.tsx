import { Pressable, StyleSheet, Text, ActivityIndicator } from "react-native";

interface IProps {
  onSubmit: () => void;
  shouldDisable: boolean;
  title: string;
}

export default function SubmitButton({
  onSubmit,
  shouldDisable,
  title,
}: IProps) {
  return (
    <Pressable
      testID="submit-btn"
      style={styles.signUpButton}
      disabled={shouldDisable}
      onPress={onSubmit}>
      {shouldDisable ? (
        <ActivityIndicator size="small" color="#f9f9f9" />
      ) : (
        <Text style={styles.signUpButtonText}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  signUpButton: {
    backgroundColor: "#3A86FF",
    paddingHorizontal: 12,
    paddingVertical: 16,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  signUpButtonText: {
    color: "#f9f9f9",
    fontSize: 16,
    fontWeight: "600",
  },
});
