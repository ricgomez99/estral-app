import { View, StyleSheet } from "react-native";
import SubmitButton from "../../SubmitButton";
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
      <SubmitButton
        shouldDisable={shouldDisable}
        onSubmit={onSubmit}
        title={buttonText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    marginBottom: 16,
  },
});
