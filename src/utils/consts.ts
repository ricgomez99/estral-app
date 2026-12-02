import { OptionType } from "@/types/picker-types";
import { TabProps, DrawerScreenProps } from "@/types/tabs-types";
import { ReproductiveMilestone } from "@/types/reproductive-calculation-types";
import {
  SignInErrorKind,
  SignUpErrorKind,
  SignUpRole,
} from "@/types/auth-types";

const VIEW_TABS: TabProps[] = [
  {
    tabName: "index",
    tabTitle: "Home",
    iconName: "home",
  },
  {
    tabName: "workshop",
    tabTitle: "Workshop",
    headerShown: false,
    iconName: "pencil",
  },
  {
    tabName: "profile",
    tabTitle: "Profile",
    iconName: "user",
  },
  {
    tabName: "settings",
    tabTitle: "Settings",
    iconName: "cog",
  },
];

const DRAWER_SCREENS: DrawerScreenProps[] = [
  {
    screenName: "animals",
    options: {
      drawerLabel: "Animals",
    },
  },
  {
    screenName: "ranges",
    options: {
      drawerLabel: "Ranges",
    },
  },
  {
    screenName: "calculations",
    options: {
      drawerLabel: "Calculations",
    },
  },
];

const sexOptions: OptionType[] = [
  { label: "Male", value: "Male" },
  { label: "Female", value: "Female" },
];

const typeOptions: OptionType[] = [
  { label: "Donkey", value: "donkey" },
  { label: "Horse", value: "horse" },
  { label: "Zebra", value: "zebra" },
];

const conditionOptions: OptionType[] = [
  { label: "Young Female", value: "Young Female" },
  { label: "Pregnant", value: "Pregnant" },
  { label: "Not Pregnant", value: "Not Pregnant" },
];

const medicationOptions: OptionType[] = [
  { label: "Gnrh", value: "gnrh" },
  { label: "Progesterone", value: "progesterone" },
];

const cancelEventOptions: OptionType[] = [
  { label: "Failed Pregnancy", value: "failed_pregnancy" },
  { label: "Health Issue", value: "health_issue" },
  {
    label: "Recipient Desynchronization",
    value: "recipient_desynchronization",
  },
  { label: "Breeding Stock Unavailable", value: "semen_unavailable" },
  { label: "Operational Decision", value: "magement" },
  { label: "Data Entry Error", value: "data_entry_error" },
  { label: "Other", value: "other" },
];

const images = {
  defaultHorse: require("../../assets/default-horse.jpg"),
  defaultVet: require("../../assets/default-vet.jpg"),
  googleLogo: require("../../assets/google.png"),
} as const;

const BREEDS = [
  "Colombian Criollo Horse (CCC)",
  "Purebred Spanish Horse (PRE)",
  "Purebred Lusitano",
  "Gypsy",
  "Arabian horse",
  "American Quarter Horse",
  "Friesian horse",
  "Apaloosa",
  "Shire",
  "Percheron",
  "Dutch Warmblood (KWPN)",
  "Thoroughbred horse",
  "Hanoverian",
  "Azteca",
  "Argentine Sport Horse",
  "Chilean Criollo",
  "Peruvian Paso Horse",
  "Mangalarga Marchador",
] as const;

const MIXES = ["Mix 1", "Mix 2", "Mix 3", "Mix 4"] as const;

const REPRODUCTION_TYPES = ["Natural", "Insemination", "Transfer"];

const REPRODUCTIVE_MILESTONES: ReproductiveMilestone = {
  first_pregnancy_check: {
    min_days: 14,
    max_days: 16,
    title: "Pregnancy Check",
    description: "Verify if the animal is indeed pregnant",
    event_type: "pregnancy_check",
  },
  second_pregnancy_check: {
    min_days: 25,
    max_days: 30,
    title: "Secondary Pregnancy Check",
    description: "Additional pregnancy check control",
    event_type: "pregnancy_check",
  },
  discharge_confirmation: {
    min_days: 45,
    max_days: 50,
    title: "Medical Discharge Confirmation",
    description: "Definitive confirmation for the animal's pregnancy status",
    event_type: "treatment",
  },
  first_control: {
    min_days: 70,
    max_days: 80,
    title: "Antenatal Care",
    description: "Check the fetus's status",
    event_type: "treatment",
  },
  second_control: {
    min_days: 235,
    max_days: 245,
    title: "Determine Birth Type",
    description: "Verify the animal conditions and possible birth type",
    event_type: "birth_type_check",
  },
  expected_birth: {
    min_days: 330,
    max_days: 350,
    title: "Expected Birth",
    description: "Prepare for the birth of the animal",
    event_type: "expected_birth",
  },
};

const REPRODUCTIVE_MILESTONES_DONANT_TRANSFER: ReproductiveMilestone = {
  embryon_flush: {
    min_days: 7,
    max_days: 9,
    title: "Embryo Check & Flush",
    description: "Check the embryo status and complete the flush process",
    event_type: "embryo_flush",
  },
  next_estrus: {
    min_days: 18,
    max_days: 23,
    title: "Next Estrus",
    description: "The next possible estrus range",
    event_type: "estrus_range",
  },
};

const REPRODUCTIVE_MILESTONES_RECEPTOR_TRANSFER: ReproductiveMilestone = {
  receptor_pregnancy_check: {
    min_days: 14,
    max_days: 16,
    title: "Receptor Pregnancy Check",
    description: "Verification for embryo transfer process",
    event_type: "pregnancy_check",
  },
  expected_birth: {
    min_days: 330,
    max_days: 350,
    title: "Expected Birth",
    description: "Projected birth date adjusted by embryo age",
    event_type: "expected_birth",
  },
};

const REPRODUCTIVE_MILESTONES_NEXT_OESTRUS: ReproductiveMilestone = {
  next_oestrus: {
    min_days: 21,
    max_days: 25,
    title: "Next Estimated Oestrus",
    description: "Time window for the next oestrus",
    event_type: "estrus_range",
  },
};

const SIGN_UP_ROLES = ["vet", "ranch_owner"] as const;

const SIGNIN_ERROR_MESSAGES: Record<SignInErrorKind, string> = {
  invalid_credentials: "Incorrect Email or Password",
  email_not_confirmed: "Your email address must be confirmed",
  rate_limited: "Sign In rate limit attempts exceeded, try again later",
  banned: "This account is not allowed to sign in",
  unknown: "Unable to sign in, please try again",
};

const SIGN_UP_ERROR_MESSAGES: Record<SignUpErrorKind, string> = {
  user_already_exists: "The user has been already registered",
  phone_already_exists: "The phone number has been already registered",
  weak_password: "The password does not meet the requirements",
  invalid_email: "Enter a valid email address",
  email_not_authorized: "This email is not authorized",
  signup_disabled: "Unable to signup with these credentials",
  provider_disabled: "Provider not available",
  rate_limited: "Sign Up rate limit attempts exceeded, try again later",
  captcha_failed: "Captcha has failed",
  validation_failed: "The credentials validation has failed",
  server_error: "Unexpected server error, try again later",
  network: "Poor connection, please try again",
  unknown: "Unable to process the signup, try again later",
};

const VET_SPECIALTIES = [
  "general_practice",
  "internal_medicine",
  "surgery",
  "reproduction",
  "neonatology",
  "integrative_medicine",
  "other",
] as const;

const VET_SPECIALTIES_LABELS: Record<(typeof VET_SPECIALTIES)[number], string> =
  {
    general_practice: "General Medicine",
    internal_medicine: "Internal Medicine",
    surgery: "Surgery",
    reproduction: "Reproduction",
    neonatology: "Neonatology",
    integrative_medicine: "Integrative Medicine",
    other: "Other",
  };

const VET_SPECIALTIES_OPTIONS = VET_SPECIALTIES.map((speciality) => ({
  label: VET_SPECIALTIES_LABELS[speciality],
  value: speciality,
}));

const ONBOARDING_ERROR_MESSAGES: Record<string, string> = {
  phone_taken: "This number is already registered.",
  invalid_phone: "Invalid phone number.",
  invalid_role: "Invalid role.",
  invalid_specialties: "Select between 1 and 3 specialties.",
  invalid_specialty: "There's an invalid specialty.",
  invalid_license: "Invalid license format",
  already_onboarded: "Your profile has been completed already.",
};

const ROLE_LABELS: Record<SignUpRole, string> = {
  vet: "I'm a veterinarian",
  ranch_owner: "I'm a ranch owner",
};

const ROLE_OPTIONS = SIGN_UP_ROLES.map((role) => ({
  label: ROLE_LABELS[role],
  value: role,
}));

const MAX_SPECIALTIES = 3;

const TOTAL_STEPS_BY_ROLE: Record<SignUpRole, number> = {
  vet: 2,
  ranch_owner: 2,
};

export {
  VIEW_TABS,
  DRAWER_SCREENS,
  REPRODUCTIVE_MILESTONES,
  REPRODUCTIVE_MILESTONES_DONANT_TRANSFER,
  REPRODUCTIVE_MILESTONES_RECEPTOR_TRANSFER,
  REPRODUCTIVE_MILESTONES_NEXT_OESTRUS,
  REPRODUCTION_TYPES,
  ROLE_LABELS,
  ROLE_OPTIONS,
  BREEDS,
  MIXES,
  MAX_SPECIALTIES,
  SIGNIN_ERROR_MESSAGES,
  SIGN_UP_ERROR_MESSAGES,
  SIGN_UP_ROLES,
  VET_SPECIALTIES,
  VET_SPECIALTIES_LABELS,
  VET_SPECIALTIES_OPTIONS,
  ONBOARDING_ERROR_MESSAGES,
  sexOptions,
  typeOptions,
  TOTAL_STEPS_BY_ROLE,
  medicationOptions,
  cancelEventOptions,
  conditionOptions,
  images,
};
