import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect } from "react";
import { useOnboardingStore } from "@/stores/useOnboardingStore";

export default function OnboardingLayout() {
  useEffect(() => {
    return () => useOnboardingStore.getState().reset();
  }, []);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        marginVertical: 5,
        marginHorizontal: 10,
      }}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="vet" />
        <Stack.Screen name="ranch" />
      </Stack>
    </SafeAreaView>
  );
}
