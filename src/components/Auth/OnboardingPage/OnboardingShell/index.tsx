import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import FormHeader from "../../FormHeader";
import StepIndicator from "@/components/shared/StepIndicator";

interface IProps {
  title: string;
  subtitle: string;
  step: number;
  totalSteps: number;
  children: React.ReactNode;
}

export default function OnboardingShell({
  title,
  subtitle,
  step,
  totalSteps,
  children,
}: IProps) {
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        <StepIndicator step={step} totalSteps={totalSteps} />
        <FormHeader headerTitle={title} headerSubtitle={subtitle} />

        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    padding: 24,
    gap: 16,
  },
});
