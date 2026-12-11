import { useEffect } from "react";
import { Stack } from "expo-router";
import SpinLoader from "@/components/shared/SpinLoader";
import { useAuthStore } from "@/stores";
import { useInitNotifications, useSyncPushToken } from "@/hooks/notifications";
import LoadProfileErrorScreen from "@/screens/Errors/LoadProfileError";
import { useMediaLibraryPermission } from "@/hooks/useMediaLibraryPermission";
import { useSupabaseDeepLink } from "@/hooks/navigation/useSupabaseDeepLink";

export default function RootNavigator() {
  const {
    session,
    initialize,
    isLoading,
    profile,
    profileError,
    refreshProfile,
    signOut,
  } = useAuthStore();

  useEffect(() => {
    initialize();
  }, []);

  useSupabaseDeepLink();
  useInitNotifications();
  useSyncPushToken();
  useMediaLibraryPermission({ requestOnMount: false });

  const isAuthenticated = !!session;

  const pendingProfile = isAuthenticated && !profile;

  if (isLoading || pendingProfile) {
    return <SpinLoader />;
  }

  if (isAuthenticated && !profile && profileError && !isLoading) {
    return (
      <LoadProfileErrorScreen
        message={profileError}
        onRetry={refreshProfile}
        onSignOut={signOut}
      />
    );
  }

  const isOnboarded = profile?.is_onboarded === true;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Protected Routes */}
      <Stack.Protected guard={isAuthenticated && isOnboarded}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      {/* Onboarding */}
      <Stack.Protected guard={isAuthenticated && !isOnboarded}>
        <Stack.Screen name="onboarding" />
      </Stack.Protected>

      {/* Login */}
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
