import { useCallback, useEffect, useState } from "react";
import * as ImagePicker from "expo-image-picker";

interface IOptions {
  requestOnMount?: boolean;
}

export function useMediaLibraryPermission(options: IOptions = {}) {
  const { requestOnMount = false } = options;
  const [granted, setGranted] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkPermissions = useCallback(async () => {
    setIsChecking(true);
    try {
      const status = await ImagePicker.getMediaLibraryPermissionsAsync();
      setGranted(status.granted);
      return status.granted;
    } finally {
      setIsChecking(false);
    }
  }, []);

  const ensurePermission = useCallback(async () => {
    setIsChecking(true);
    try {
      const current = await ImagePicker.getMediaLibraryPermissionsAsync();
      if (current.granted) {
        setGranted(true);
        return true;
      }

      const requested = await ImagePicker.requestMediaLibraryPermissionsAsync();
      setGranted(requested.granted);
      return requested.granted;
    } finally {
      setIsChecking(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      const response = requestOnMount
        ? await ImagePicker.requestMediaLibraryPermissionsAsync()
        : await ImagePicker.getMediaLibraryPermissionsAsync();

      if (!cancelled) {
        setGranted(response.granted);
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [requestOnMount]);

  return {
    granted,
    isChecking,
    checkPermissions,
    ensurePermission,
  };
}
