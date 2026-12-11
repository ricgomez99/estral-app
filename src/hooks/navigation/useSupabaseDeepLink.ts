// hooks/useSupabaseDeepLink.ts
import { useEffect, useRef } from "react";
import * as Linking from "expo-linking";
import { supabase } from "@/lib";

function extractAuthParams(url: string) {
  const [withoutHash, hash = ""] = url.split("#");
  const query = withoutHash.split("?")[1] ?? "";

  const queryParams = new URLSearchParams(query);
  const hashParams = new URLSearchParams(hash);

  return {
    code: queryParams.get("code"),
    accessToken:
      hashParams.get("access_token") ?? queryParams.get("access_token"),
    refreshToken:
      hashParams.get("refresh_token") ?? queryParams.get("refresh_token"),
    errorDescription:
      hashParams.get("error_description") ??
      queryParams.get("error_description"),
  };
}

export function useSupabaseDeepLink() {
  const handledUrls = useRef<Set<string>>(new Set());

  useEffect(() => {
    const handleUrl = async (url: string | null) => {
      if (!url || handledUrls.current.has(url)) return;

      const { code, accessToken, refreshToken, errorDescription } =
        extractAuthParams(url);

      if (!code && !accessToken && !errorDescription) return;
      handledUrls.current.add(url);

      if (errorDescription) {
        console.warn(
          "Auth redirect error:",
          decodeURIComponent(errorDescription),
        );
        return;
      }

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error)
          console.error("exchangeCodeForSession failed:", error.message);
        return;
      }

      if (accessToken && refreshToken) {
        const { error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });
        if (error) console.error("setSession failed:", error.message);
      }
    };

    // 1. Handle cold-start link that opened the app
    Linking.getInitialURL().then(handleUrl);

    // 2. Handle links received while the app is already open
    const subscription = Linking.addEventListener("url", ({ url }) => {
      handleUrl(url);
    });

    return () => subscription.remove();
  }, []);
}
