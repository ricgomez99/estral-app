import { act, renderHook } from "@testing-library/react-native";
import { useController } from "react-hook-form";
import { AuthService } from "@/services";
import { setUserAvatar } from "@/services/storage/uploadAvatarImage";
import { OnboardingError } from "@/helpers/customErrorClasses/onboarding-error";
import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { TOTAL_STEPS_BY_ROLE } from "@/utils/consts";
import { useVetStep } from "../onboarding/useVetStep";

const mockRefreshProfile = jest.fn();
let mockAuthState: any;

jest.mock("@/stores", () => {
  const useAuthStore: any = (selector: (s: any) => unknown) =>
    selector(mockAuthState);
  useAuthStore.getState = () => mockAuthState;
  return { useAuthStore };
});

jest.mock("@/services", () => ({
  AuthService: { completeOnboarding: jest.fn() },
}));

jest.mock("@/services/storage/uploadAvatarImage", () => ({
  setUserAvatar: jest.fn(),
}));

const completeOnboarding = AuthService.completeOnboarding as jest.Mock;
const setUserAvatarMock = setUserAvatar as jest.Mock;

function useHarness() {
  const hook = useVetStep();
  const specialties = useController({
    control: hook.control,
    name: "specialties",
  });
  const license = useController({
    control: hook.control,
    name: "license_number",
  });
  return { hook, specialties, license };
}

let result!: { current: ReturnType<typeof useHarness> };

const captured = {
  get hook() {
    return result.current.hook;
  },
  get specialties() {
    return result.current.specialties;
  },
  get license() {
    return result.current.license;
  },
};

const setup = async () => {
  const rendered = await renderHook(useHarness);
  result = rendered.result;
};

const fill = async ({
  specialties = ["surgery"],
  license = "",
}: { specialties?: string[]; license?: string } = {}) => {
  await act(async () => {
    captured.specialties.field.onChange(specialties);
    captured.license.field.onChange(license);
  });
};

const submit = async () => {
  await act(async () => {
    await captured.hook.submit();
  });
};

const rootError = () => captured.hook.errors.root?.message;

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------
const PROFILE = { role: "vet" as const, phone_number: "+573001234567" };
const LOCAL_IMAGE = "file:///tmp/avatar.jpg";
const UPLOADED_PATH = "user-1/1730000000000.jpg";

let errorSpy: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  completeOnboarding.mockReset().mockResolvedValue(undefined);
  setUserAvatarMock.mockReset().mockResolvedValue(UPLOADED_PATH);
  mockRefreshProfile.mockReset();

  mockAuthState = {
    user: { id: "user-1" },
    profile: { is_onboarded: false, avatar_url: null },
    refreshProfile: mockRefreshProfile,
  };

  mockRefreshProfile.mockImplementation(async () => {
    mockAuthState = {
      ...mockAuthState,
      profile: { ...mockAuthState.profile, is_onboarded: true },
    };
  });

  useOnboardingStore.setState({ profile: PROFILE });
  errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  errorSpy.mockRestore();
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe("useVetStep", () => {
  describe("totalSteps", () => {
    it("uses the step count of the saved role", async () => {
      await setup();
      expect(captured.hook.totalSteps).toBe(TOTAL_STEPS_BY_ROLE.vet);
    });

    it("falls back to 2 when there is no profile step", async () => {
      useOnboardingStore.setState({ profile: null });
      await setup();
      expect(captured.hook.totalSteps).toBe(2);
    });
  });

  describe("without the previous step", () => {
    it("does not call the RPC and shows an error", async () => {
      useOnboardingStore.setState({ profile: null });
      await setup();
      await fill();
      await submit();

      expect(completeOnboarding).not.toHaveBeenCalled();
      expect(setUserAvatarMock).not.toHaveBeenCalled();
      expect(rootError()).toBe("Please complete the previous step first.");
    });
  });

  describe("validation", () => {
    it("requires at least one specialty", async () => {
      await setup();
      await fill({ specialties: [] });
      await submit();

      expect(completeOnboarding).not.toHaveBeenCalled();
      expect(captured.hook.errors.specialties?.message).toBe(
        "Select at least one specialty",
      );
    });

    it("rejects more than 3 specialties", async () => {
      await setup();
      await fill({
        specialties: ["surgery", "dentistry", "nutrition", "ophthalmology"],
      });
      await submit();

      expect(completeOnboarding).not.toHaveBeenCalled();
      expect(captured.hook.errors.specialties).toBeDefined();
    });

    it("rejects an unknown specialty code", async () => {
      await setup();
      await fill({ specialties: ["not_a_specialty"] });
      await submit();

      expect(completeOnboarding).not.toHaveBeenCalled();
      expect(captured.hook.errors.specialties).toBeDefined();
    });

    it("rejects a license number with invalid characters", async () => {
      await setup();
      await fill({ license: "!!!" });
      await submit();

      expect(completeOnboarding).not.toHaveBeenCalled();
      expect(captured.hook.errors.license_number).toBeDefined();
    });
  });

  describe("successful submit", () => {
    it("calls the RPC with the profile step and the normalized vet data", async () => {
      await setup();
      await fill({
        specialties: ["surgery", "neonatology"],
        license: "  tp 123 ",
      });
      await submit();

      expect(completeOnboarding).toHaveBeenCalledTimes(1);
      expect(completeOnboarding).toHaveBeenCalledWith(
        expect.objectContaining(PROFILE),
        { specialties: ["surgery", "neonatology"], license_number: "TP 123" },
      );
      expect(mockRefreshProfile).toHaveBeenCalledTimes(1);
      expect(rootError()).toBeUndefined();
    });

    it("omits the license number when the input is empty", async () => {
      await setup();
      await fill({ license: "" });
      await submit();

      const vetArg = completeOnboarding.mock.calls[0][1];
      expect(vetArg.license_number).toBeUndefined();
    });
  });

  describe("avatar upload", () => {
    beforeEach(() => {
      useOnboardingStore.setState({
        profile: { ...PROFILE, image: LOCAL_IMAGE },
      });
    });

    it("uploads a local image before calling the RPC and stores the path", async () => {
      mockAuthState.profile.avatar_url = "user-1/old.jpg";
      await setup();
      await fill();
      await submit();

      expect(setUserAvatarMock).toHaveBeenCalledWith(
        LOCAL_IMAGE,
        "user-1",
        "user-1/old.jpg",
      );
      expect(setUserAvatarMock.mock.invocationCallOrder[0]).toBeLessThan(
        completeOnboarding.mock.invocationCallOrder[0],
      );
      expect(useOnboardingStore.getState().profile?.image).toBe(UPLOADED_PATH);
    });

    it("does not upload when the image is already a bucket path", async () => {
      useOnboardingStore.setState({
        profile: { ...PROFILE, image: UPLOADED_PATH },
      });
      await setup();
      await fill();
      await submit();

      expect(setUserAvatarMock).not.toHaveBeenCalled();
      expect(completeOnboarding).toHaveBeenCalledTimes(1);
    });

    it("does not upload when there is no image", async () => {
      useOnboardingStore.setState({ profile: PROFILE });
      await setup();
      await fill();
      await submit();

      expect(setUserAvatarMock).not.toHaveBeenCalled();
    });

    it("does not upload when there is no authenticated user, but still completes", async () => {
      mockAuthState.user = null;
      await setup();
      await fill();
      await submit();

      expect(setUserAvatarMock).not.toHaveBeenCalled();
      expect(completeOnboarding).toHaveBeenCalledTimes(1);
    });

    it("does not block onboarding when the upload fails", async () => {
      setUserAvatarMock.mockRejectedValue(new Error("upload failed"));
      await setup();
      await fill();
      await submit();

      expect(completeOnboarding).toHaveBeenCalledTimes(1);
      expect(rootError()).toBeUndefined();
      expect(useOnboardingStore.getState().profile?.image).toBe(LOCAL_IMAGE);
    });

    it("does not upload twice when the user retries after an RPC failure", async () => {
      completeOnboarding.mockRejectedValueOnce(
        new OnboardingError(
          "phone_taken",
          "This phone number is already registered.",
        ),
      );
      await setup();
      await fill();

      await submit();
      expect(rootError()).toBe("This phone number is already registered.");
      expect(setUserAvatarMock).toHaveBeenCalledTimes(1);

      await submit(); // reintento: el perfil ya trae la ruta, no la URI local
      expect(setUserAvatarMock).toHaveBeenCalledTimes(1);
      expect(completeOnboarding).toHaveBeenCalledTimes(2);
      expect(rootError()).toBeUndefined();
    });
  });

  describe("RPC errors", () => {
    it("shows the message of an OnboardingError and does not refresh", async () => {
      completeOnboarding.mockRejectedValue(
        new OnboardingError(
          "invalid_license",
          "The license number format is not valid.",
        ),
      );
      await setup();
      await fill();
      await submit();

      expect(rootError()).toBe("The license number format is not valid.");
      expect(mockRefreshProfile).not.toHaveBeenCalled();
    });

    it("shows a generic message for an unexpected error", async () => {
      completeOnboarding.mockRejectedValue(
        new TypeError("Network request failed"),
      );
      await setup();
      await fill();
      await submit();

      expect(rootError()).toBe("Unable to complete onboarding process.");
      expect(mockRefreshProfile).not.toHaveBeenCalled();
    });

    it("treats already_onboarded as success when the refresh confirms it", async () => {
      completeOnboarding.mockRejectedValue(
        new OnboardingError(
          "already_onboarded",
          "Your profile is already complete.",
        ),
      );
      await setup();
      await fill();
      await submit();

      expect(mockRefreshProfile).toHaveBeenCalledTimes(1);
      expect(rootError()).toBeUndefined();
    });

    it("reports a refresh failure after already_onboarded", async () => {
      completeOnboarding.mockRejectedValue(
        new OnboardingError(
          "already_onboarded",
          "Your profile is already complete.",
        ),
      );
      mockRefreshProfile.mockResolvedValue(undefined); // no actualiza el perfil
      await setup();
      await fill();
      await submit();

      expect(rootError()).toMatch(/couldn't refresh it/i);
    });
  });

  describe("profile refresh", () => {
    it("reports an error when the profile is still not onboarded after refreshing", async () => {
      mockRefreshProfile.mockResolvedValue(undefined);
      await setup();
      await fill();
      await submit();

      expect(completeOnboarding).toHaveBeenCalledTimes(1);
      expect(rootError()).toBe(
        "Your profile was saved, but we couldn't refresh it. Please try again.",
      );
    });

    it("clears the previous root error on a successful retry", async () => {
      completeOnboarding.mockRejectedValueOnce(new TypeError("boom"));
      await setup();
      await fill();

      await submit();
      expect(rootError()).toBe("Unable to complete onboarding process.");

      await submit();
      expect(rootError()).toBeUndefined();
    });
  });

  describe("isSubmitting", () => {
    it("is true while the RPC is pending and false afterwards", async () => {
      let resolveRpc!: () => void;
      completeOnboarding.mockReturnValue(
        new Promise<void>((resolve) => {
          resolveRpc = resolve;
        }),
      );
      await setup();
      await fill();
      expect(captured.hook.isSubmitting).toBe(false);

      let pending!: Promise<unknown>;
      await act(async () => {
        pending = captured.hook.submit(); // sin await: queda pendiente a propósito
      });
      expect(captured.hook.isSubmitting).toBe(true);

      await act(async () => {
        resolveRpc();
        await pending;
      });
      expect(captured.hook.isSubmitting).toBe(false);
    });
  });
});
