import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import {
  profileStepSchema,
  ProfileStepInput,
  ProfileStepOutput,
} from "@/lib/zod-schemas/onboardingSchema";
import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { TOTAL_STEPS_BY_ROLE } from "@/utils/consts";

export function useProfileStep() {
  const router = useRouter();
  const setProfile = useOnboardingStore((s) => s.setProfile);

  const form = useForm<ProfileStepInput, unknown, ProfileStepOutput>({
    resolver: zodResolver(profileStepSchema),
    defaultValues: { role: undefined, phone_number: "" },
    mode: "onTouched",
  });

  const role = form.watch("role");
  const totalSteps = role ? TOTAL_STEPS_BY_ROLE[role] : 2;

  const submit = form.handleSubmit((values) => {
    setProfile(values);
    if (values.role === "vet") router.push("/onboarding/vet");
  });

  return {
    control: form.control,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    totalSteps,
    submit,
  };
}
