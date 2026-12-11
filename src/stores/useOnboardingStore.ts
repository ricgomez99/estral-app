import { create } from "zustand";
import type { ProfileStepOutput } from "@/lib/zod-schemas/onboardingSchema";

type OnboardingState = {
  profile: ProfileStepOutput | null;
  setProfile: (profile: ProfileStepOutput) => void;
  reset: () => void;
};

export const useOnboardingStore = create<OnboardingState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  reset: () => set({ profile: null }),
}));
