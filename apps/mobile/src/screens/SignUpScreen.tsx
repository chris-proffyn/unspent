import { useMemo, useState } from "react";
import {
  DataAccessConfigError,
  type AuthSession,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { getSignUpEligibilityError } from "@unspent/utils";
import {
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { CheckRow } from "../components/CheckRow";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type SignUpScreenProps = {
  onSignedUp: (session: AuthSession | null, email: string) => void;
  onSignIn: () => void;
};

const PRIVACY_NOTICE_URL = "https://proffyn.com/privacy-policy/";

export function SignUpScreen({ onSignedUp, onSignIn }: SignUpScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedPrivacyOrTerms, setAcceptedPrivacyOrTerms] = useState(false);
  const [declaredAdult, setDeclaredAdult] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const dataAccess = useMemo(() => {
    try {
      return { ok: true as const, value: createMobileDataAccess() };
    } catch (caught) {
      const message =
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Unable to start authentication. Check the app configuration and try again.";
      return { ok: false as const, message };
    }
  }, []);

  async function onSubmit() {
    setError(null);
    setStatus(null);

    if (!dataAccess.ok) {
      setError(dataAccess.message);
      return;
    }

    const eligibilityError = getSignUpEligibilityError({
      acceptedPrivacyOrTerms,
      declaredAdult,
    });
    if (eligibilityError) {
      setError(eligibilityError);
      return;
    }

    setSubmitting(true);
    try {
      const result = await dataAccess.value.auth.signUp({ email, password });
      if (!result.ok) {
        setError(result.message);
        return;
      }

      onSignedUp(result.data, email.trim());
    } catch {
      setError(
        "Unable to create your account. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.screen}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <BrandHeader />
        <Text style={styles.title}>Create your account</Text>
        <Text style={styles.body}>
          Use your email address and a password. We will send a verification
          email before you can use Unspent.
        </Text>
        <AuthField
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          label="Email address"
          onChangeText={setEmail}
          value={email}
        />
        <AuthField
          autoComplete="new-password"
          label="Password"
          onChangeText={setPassword}
          secureTextEntry
          value={password}
        />
        <CheckRow
          checked={acceptedPrivacyOrTerms}
          label="I accept the privacy notice or terms"
          onToggle={() => {
            setAcceptedPrivacyOrTerms((current) => !current);
          }}
        />
        <Pressable
          accessibilityRole="link"
          onPress={() => {
            void Linking.openURL(PRIVACY_NOTICE_URL);
          }}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Read the privacy notice</Text>
        </Pressable>
        <CheckRow
          checked={declaredAdult}
          label="I confirm that I am 18 or over"
          onToggle={() => {
            setDeclaredAdult((current) => !current);
          }}
        />
        {error ? (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            {error}
          </Text>
        ) : null}
        {status ? (
          <Text accessibilityLiveRegion="polite" style={styles.status}>
            {status}
          </Text>
        ) : null}
        <View style={styles.actions}>
          <PrimaryButton
            disabled={submitting}
            label={submitting ? "Creating account…" : "Create account"}
            onPress={() => {
              void onSubmit();
            }}
          />
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={onSignIn}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Already have an account? Sign in</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: brandTokens.light,
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  kicker: {
    color: brandTokens.dark,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  title: {
    color: brandTokens.dark,
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 12,
  },
  body: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  error: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  status: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  actions: {
    marginTop: 8,
  },
  link: {
    justifyContent: "center",
    marginBottom: 12,
    minHeight: 44,
  },
  linkLabel: {
    color: brandTokens.dark,
    fontSize: 16,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
