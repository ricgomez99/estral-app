import { useForm } from "react-hook-form";
import { AuthService } from "@/services";
import { LoginFormValues, authSchema } from "@/lib/zod-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignInError } from "@/helpers/customErrorClasses/sign-in-error";
import { SIGNIN_ERROR_MESSAGES } from "@/utils/consts";
import { View, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import FormHeader from "../Auth/FormHeader";
import ErrorText from "../Auth/ErrorText";
import HeadToLink from "../Auth/HeadToLink";
import FormFooter from "../Auth/LoginPage/FormFooter";
import RegularInput from "../Auth/Inputs/RegularInput";
import PasswordInput from "../Auth/Inputs/Password";
import { ScrollView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";
interface ILoginProps {
  email: string;
  password: string;
}

export default function LoginForm() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    clearErrors,
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: undefined,
      password: undefined,
    },
    resolver: zodResolver(authSchema),
    mode: "onChange",
  });

  const submit = async (data: ILoginProps) => {
    if (!data.email || !data.password) return;
    clearErrors("root");
    try {
      await AuthService.signInWithEmail(data.email, data.password);
    } catch (error) {
      console.error("Error signing in with Email:", error);
      const message =
        error instanceof SignInError
          ? error.message
          : SIGNIN_ERROR_MESSAGES.unknown;

      setError("root", { message });
    }
  };

  const insets = useSafeAreaInsets();
  const HEADER_TITLE = "Welcome back";
  const HEADER_SUBTITTLE =
    "Let's get you signed in! Please enter your \nemail & password bellow.";

  return (
    <KeyboardAvoidingView
      style={loginStyles.formContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView
        style={loginStyles.flex}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: Math.max(insets.bottom, 24) + 24,
        }}
        showsVerticalScrollIndicator={false}>
        <FormHeader
          headerTitle={HEADER_TITLE}
          headerSubtitle={HEADER_SUBTITTLE}
        />
        <View style={loginStyles.formInputsContainer}>
          <RegularInput
            control={control}
            controllerName="email"
            label="Email"
            type="email"
            placeHolder="example@gmail.com"
          />
          <PasswordInput control={control} controllerName="password" />
        </View>
        <HeadToLink
          mainText="Forgot Password ?"
          linkText="Click here"
          linkUrl=""
          alignment="start"
        />
        {errors.root && <ErrorText errorMessage={errors.root.message} />}

        <FormFooter
          shouldDisable={isSubmitting}
          onSubmit={handleSubmit(submit)}
        />

        <HeadToLink
          mainText="Don't have any account ?"
          linkText="Signup"
          linkUrl="signup"
          alignment="center"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const loginStyles = StyleSheet.create({
  formContainer: {
    flex: 1,
    gap: 20,
  },
  flex: {
    flex: 1,
  },
  formInputsContainer: {
    gap: 20,
    marginVertical: 40,
  },
});
