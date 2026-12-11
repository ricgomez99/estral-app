import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import FormHeader from "../../FormHeader";
import StepIndicator from "@/components/shared/StepIndicator";
import { ScrollView } from "react-native-gesture-handler";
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
      behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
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
    paddingHorizontal: 24,
    paddingTop: 20,
  },

  content: {
    flexGrow: 1,
    gap: 16,
    paddingBottom: 32,
  },
});
