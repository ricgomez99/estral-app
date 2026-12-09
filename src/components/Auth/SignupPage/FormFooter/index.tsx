import { View, StyleSheet } from "react-native";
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
        title="Create Account"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    marginVertical: 16,
  },
});
