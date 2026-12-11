import { useOnboardingStore } from "@/stores/useOnboardingStore";

export function useRequireProfileStep() {
  const profile = useOnboardingStore((s) => s.profile);
  return { profile, hasProfileStep: profile !== null };
}
