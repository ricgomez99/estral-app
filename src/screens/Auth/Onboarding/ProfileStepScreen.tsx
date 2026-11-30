import { useProfileStep } from "@/hooks/onboarding/useProfileStep";
import { Controller } from "react-hook-form";
import OnboardingShell from "@/components/Auth/OnboardingPage/OnboardingShell";
import RegularInput from "@/components/Auth/Inputs/RegularInput";
import ErrorText from "@/components/Auth/ErrorText";
import FormFooter from "@/components/Auth/OnboardingPage/FormFooter";
import Select from "@/components/shared/Select";
import { ROLE_OPTIONS, images } from "@/utils/consts";
import { FormImageController } from "@/components/shared/Controllers";
import { View, StyleSheet } from "react-native";
import { Host } from "@expo/ui";

export default function ProfileStepScreen() {
  const { control, submit, isSubmitting, errors, totalSteps } =
    useProfileStep();
  const TITLE = "Tell us about you!";
  const SUBTITLE = "This helps us set upt your account.";
  const defaultImage = images.defaultVet;

  return (
    <OnboardingShell
      title={TITLE}
      subtitle={SUBTITLE}
      step={1}
      totalSteps={totalSteps}>
      <View style={styles.inputsContainer}>
        <FormImageController
          control={control}
          controllerName="image"
          labelText="Select a profile picture"
          fallbackImage={defaultImage}
        />
        <Controller
          control={control}
          name="role"
          render={({ field: { value, onChange }, fieldState: { error } }) => {
            return (
              <View style={styles.rolesContainer}>
                <Host matchContents={true}>
                  <Select
                    value={value}
                    onChange={onChange}
                    placeholder="Role"
                    options={ROLE_OPTIONS}
                  />
                </Host>
                {error && <ErrorText errorMessage={error.message} />}
              </View>
            );
          }}
        />

        <RegularInput
          control={control}
          controllerName="phone_number"
          label="Phone number"
          type="tel"
          placeHolder="+1 212 555 0199"
        />
      </View>
      {errors.root && <ErrorText errorMessage={errors.root.message} />}
      <FormFooter shouldDisable={isSubmitting} onSubmit={submit} />
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  inputsContainer: {
    marginVertical: 40,
    gap: 16,
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  rolesContainer: {
    flex: 1,
    marginVertical: 16,
    gap: 8,
  },
});
