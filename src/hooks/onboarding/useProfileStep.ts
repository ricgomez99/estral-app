import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Href, useRouter } from "expo-router";
import {
  profileStepSchema,
  ProfileStepInput,
  ProfileStepOutput,
} from "@/lib/zod-schemas/onboardingSchema";
import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { TOTAL_STEPS_BY_ROLE } from "@/utils/consts";
import Toast from "react-native-toast-message";

export function useProfileStep() {
  const router = useRouter();
  const setProfile = useOnboardingStore((s) => s.setProfile);

  const NEXT_STEP_BY_ROLE: Partial<Record<ProfileStepOutput["role"], Href>> = {
    vet: "/onboarding/vet",
    // ranch_owner: '/onboarding/ranch'
  };

  const form = useForm<ProfileStepInput, unknown, ProfileStepOutput>({
    resolver: zodResolver(profileStepSchema),
    defaultValues: { role: "vet", phone_number: "", image: "" },
    mode: "onTouched",
  });

  const role = form.watch("role");
  const totalSteps = role ? TOTAL_STEPS_BY_ROLE[role] : 2;

  const submit = form.handleSubmit((values) => {
    setProfile(values);
    const nextRoute = NEXT_STEP_BY_ROLE[values.role];

    if (nextRoute) {
      router.push(nextRoute);
      return;
    }

    Toast.show({
      type: "info",
      text1: "Soon",
      text2: "The flow for this role will be complete.",
      position: "top",
    });
  });

  return {
    control: form.control,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    totalSteps,
    submit,
  };
}
