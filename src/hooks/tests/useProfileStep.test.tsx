import { act, renderHook } from "@testing-library/react-native";
import { useController } from "react-hook-form";
import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { useProfileStep } from "../onboarding/useProfileStep";
import { TOTAL_STEPS_BY_ROLE } from "@/utils/consts";
import Toast from "react-native-toast-message";

const mockPush = jest.fn();

jest.mock("expo-router", () => ({
  useRouter: () => ({ push: mockPush }),
}));

jest.mock("react-native-toast-message", () => ({
  __esModule: true,
  default: { show: jest.fn() },
}));

function useHarness() {
  const hook = useProfileStep();
  const role = useController({ control: hook.control, name: "role" });
  const phone = useController({ control: hook.control, name: "phone_number" });
  const image = useController({ control: hook.control, name: "image" });
  return { hook, role, phone, image };
}

let result!: { current: ReturnType<typeof useHarness> };

const captured = {
  get hook() {
    return result.current.hook;
  },
  get role() {
    return result.current.role;
  },
  get phone() {
    return result.current.phone;
  },
  get image() {
    return result.current.image;
  },
};

const setup = async () => {
  const rendered = await renderHook(useHarness);
  result = rendered.result;
};

const fill = async ({
  role = "vet",
  phone = "+57 3001234567",
  image,
}: { role?: string; phone?: string; image?: string } = {}) => {
  await act(async () => {
    captured.role.field.onChange(role);
    captured.phone.field.onChange(phone);
    if (image !== undefined) captured.image.field.onChange(image);
  });
};

const submit = async () => {
  await act(async () => {
    await captured.hook.submit();
  });
};

const savedProfile = () => useOnboardingStore.getState().profile;

beforeEach(() => {
  jest.clearAllMocks();
  useOnboardingStore.setState({ profile: null });
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe("useProfileStep", () => {
  describe("initial state", () => {
    it("starts idle, without errors, and with 2 steps", async () => {
      await setup();

      expect(captured.hook.isSubmitting).toBe(false);
      expect(captured.hook.errors.role).toBeUndefined();
      expect(captured.hook.errors.phone_number).toBeUndefined();
      expect(captured.hook.totalSteps).toBe(2);
    });
  });

  describe("totalSteps", () => {
    it("follows the selected role", async () => {
      await setup();
      await fill({ role: "vet" });

      expect(captured.hook.totalSteps).toBe(TOTAL_STEPS_BY_ROLE.vet);
    });
  });

  describe("validation", () => {
    it("does not save or navigate with an empty form", async () => {
      await setup();
      await submit();

      expect(captured.hook.errors.role).toBeUndefined();
      expect(captured.hook.errors.phone_number).toBeDefined();
      expect(savedProfile()).toBeNull();
      expect(mockPush).not.toHaveBeenCalled();
    });

    it("requires a phone number", async () => {
      await setup();
      await fill({ phone: "" });
      await submit();

      expect(captured.hook.errors.phone_number?.message).toBe(
        "Phone number is required",
      );
      expect(savedProfile()).toBeNull();
      expect(mockPush).not.toHaveBeenCalled();
    });

    it.each(["123", "abcdef", "+0000000000", "3001234567 ext 9"])(
      "rejects the invalid phone %p",
      async (phone) => {
        await setup();
        await fill({ phone });
        await submit();

        expect(captured.hook.errors.phone_number).toBeDefined();
        expect(savedProfile()).toBeNull();
        expect(mockPush).not.toHaveBeenCalled();
      },
    );

    it("rejects a role that is not allowed for self sign-up", async () => {
      await setup();
      await fill({ role: "admin" });
      await submit();

      expect(captured.hook.errors.role).toBeDefined();
      expect(savedProfile()).toBeNull();
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  describe("successful submit", () => {
    it("saves the normalized profile (E.164 phone) in the onboarding store", async () => {
      await setup();
      await fill({ phone: "+57 300 123 4567" });
      await submit();

      expect(savedProfile()).toEqual(
        expect.objectContaining({ role: "vet", phone_number: "+573001234567" }),
      );
    });

    it("navigates to the vet step", async () => {
      await setup();
      await fill();
      await submit();

      expect(mockPush).toHaveBeenCalledTimes(1);
      expect(mockPush).toHaveBeenCalledWith("/onboarding/vet");
    });

    it("keeps the optional image in the saved profile", async () => {
      await setup();
      await fill({ image: "file:///tmp/avatar.jpg" });
      await submit();

      expect(savedProfile()?.image).toBe("file:///tmp/avatar.jpg");
    });

    it("works without an image", async () => {
      await setup();
      await fill();
      await submit();

      expect(savedProfile()?.image).toBeFalsy();
      expect(mockPush).toHaveBeenCalledTimes(1);
    });

    it("does not navigate twice if the user submits again after fixing an error", async () => {
      await setup();
      await fill({ phone: "123" });
      await submit();
      expect(mockPush).not.toHaveBeenCalled();

      await fill({ phone: "+57 300 123 4567" });
      await submit();
      expect(mockPush).toHaveBeenCalledTimes(1);
      expect(captured.hook.errors.phone_number).toBeUndefined();
    });

    it("shows a toast instead of navigating for a role without a next step", async () => {
      await setup();
      await fill({ role: "ranch_owner" });
      await submit();

      expect(mockPush).not.toHaveBeenCalled();
      expect(Toast.show).toHaveBeenCalledWith(
        expect.objectContaining({ type: "info" }),
      );
    });

    it("does not show the toast when the role has a next step", async () => {
      await setup();
      await fill({ role: "vet" });
      await submit();

      expect(Toast.show).not.toHaveBeenCalled();
      expect(mockPush).toHaveBeenCalledWith("/onboarding/vet");
    });
  });
});
