import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  vetStepSchema,
  VetStepInput,
  VetStepOutput,
} from "@/lib/zod-schemas/onboardingSchema";
import { useAuthStore } from "@/stores";
import { TOTAL_STEPS_BY_ROLE } from "@/utils/consts";
import { useRequireProfileStep } from "./useRequireProfileStep";
import { AuthService } from "@/services";
import { OnboardingError } from "@/helpers/customErrorClasses/onboarding-error";
import { setUserAvatar } from "@/services/storage/uploadAvatarImage";
import { useOnboardingStore } from "@/stores/useOnboardingStore";

export function useVetStep() {
  const refreshProfile = useAuthStore((s) => s.refreshProfile);
  const setProfile = useOnboardingStore((s) => s.setProfile);
  const { profile } = useRequireProfileStep();

  const form = useForm<VetStepInput, unknown, VetStepOutput>({
    resolver: zodResolver(vetStepSchema),
    defaultValues: { specialties: [], license_number: "" },
    mode: "onTouched",
  });

  const role = profile?.role;
  const totalSteps = role ? TOTAL_STEPS_BY_ROLE[role] : 2;
  const setError = form.setError;

  const submit = form.handleSubmit(async (values) => {
    if (!profile) {
      setError("root", {
        message: "Please complete the previous step first.",
      });
      return;
    }

    const { user, profile: authProfile } = useAuthStore.getState();

    if (profile?.image?.startsWith("file://") && user) {
      try {
        const avatarPath = await setUserAvatar(
          profile.image,
          user.id,
          authProfile?.avatar_url,
        );
        setProfile({ ...profile, image: avatarPath });
      } catch (error) {
        console.error("Avatar upload failed:", error);
      }
    }

    try {
      await AuthService.completeOnboarding(profile, values);
    } catch (error) {
      if (!(error instanceof OnboardingError)) {
        setError("root", { message: "Unable to complete onboarding process." });
        return;
      }

      if (error.code !== "already_onboarded") {
        setError("root", { message: error.message });
        return;
      }
    }
    await refreshProfile();
    const onboardingComplete = useAuthStore.getState().profile?.is_onboarded;

    if (onboardingComplete !== true) {
      setError("root", {
        message:
          "Your profile was saved, but we couldn't refresh it. Please try again.",
      });
    }
  });

  return {
    control: form.control,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    totalSteps,
    submit,
  };
}
