import OnboardingShell from "@/components/Auth/OnboardingPage/OnboardingShell";
import { useVetStep } from "@/hooks/onboarding/useVetStep";
import RegularInput from "@/components/Auth/Inputs/RegularInput";
import { Controller } from "react-hook-form";
import MultiSelect from "@/components/shared/MultiSelect";
import { VET_SPECIALTIES_OPTIONS } from "@/utils/consts";
import { View, StyleSheet } from "react-native";
import ErrorText from "@/components/Auth/ErrorText";
import FormFooter from "@/components/Auth/OnboardingPage/FormFooter";

export default function VetStepScreen() {
  const TITLE = "We're almost done!";
  const SUBTITLE = "Please indicate the following data";

  const { totalSteps, control, errors, isSubmitting, submit } = useVetStep();

  return (
    <OnboardingShell
      title={TITLE}
      subtitle={SUBTITLE}
      step={2}
      totalSteps={totalSteps}>
      <View style={styles.inputsContainer}>
        <RegularInput
          control={control}
          controllerName="license_number"
          label="Your License Number"
          placeHolder="TP 123"
          type="text"
        />
        <Controller
          control={control}
          name="specialties"
          render={({ field: { value, onChange }, fieldState: { error } }) => {
            return (
              <>
                <MultiSelect
                  options={VET_SPECIALTIES_OPTIONS}
                  value={value}
                  onChange={onChange}
                  label="Your Specialties"
                />
                {error && <ErrorText errorMessage={error.message} />}
              </>
            );
          }}
        />
      </View>

      {errors.root && <ErrorText errorMessage={errors.root.message} />}
      <FormFooter
        shouldDisable={isSubmitting}
        onSubmit={submit}
        buttonText="Done"
      />
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  inputsContainer: {
    gap: 20,
    marginVertical: 40,
  },
});
