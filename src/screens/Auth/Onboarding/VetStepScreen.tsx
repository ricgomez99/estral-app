import OnboardingShell from "@/components/Auth/OnboardingPage/OnboardingShell";
import { useVetStep } from "@/hooks/onboarding/useVetStep";
import RegularInput from "@/components/Auth/Inputs/RegularInput";
import { Controller } from "react-hook-form";
import MultiSelect from "@/components/shared/MultiSelect";
import { VET_SPECIALTIES_OPTIONS } from "@/utils/consts";
import { View } from "react-native";
import ErrorText from "@/components/Auth/ErrorText";

export default function VetStepScreen() {
  const TITLE = "";
  const SUBTITLE = "";

  const { totalSteps, control } = useVetStep();

  return (
    <OnboardingShell
      title={TITLE}
      subtitle={SUBTITLE}
      step={2}
      totalSteps={totalSteps}>
      <RegularInput
        control={control}
        controllerName="license_number"
        label="License Number"
        placeHolder="aabb1334"
        type="text"
      />
      <Controller
        control={control}
        name="specialties"
        render={({ field: { value, onChange }, fieldState: { error } }) => {
          return (
            <View>
              <MultiSelect
                options={VET_SPECIALTIES_OPTIONS}
                value={value}
                onChange={onChange}
                label="Specialties"
              />
              {error && <ErrorText errorMessage={error.message} />}
            </View>
          );
        }}
      />
    </OnboardingShell>
  );
}
