import { GoogleSignInButton } from "@/components/shared/Buttons";
import { View, StyleSheet, Text } from "react-native";
import SubmitButton from "../../SubmitButton";
interface IProps {
  shouldDisable: boolean;
  onSubmit: () => void;
}

export default function FormFooter({ shouldDisable, onSubmit }: IProps) {
  return (
    <View style={styles.container}>
      <SubmitButton
        shouldDisable={shouldDisable}
        onSubmit={onSubmit}
        title="Sign In"
      />
      <View style={styles.buttonsSpearator}>
        <Text style={styles.buttonsSpearatorText}>Or</Text>
      </View>
      <GoogleSignInButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    marginVertical: 16,
  },
  buttonsSpearator: {
    marginVertical: 2,
  },
  buttonsSpearatorText: {
    color: "#1e1e1e",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
