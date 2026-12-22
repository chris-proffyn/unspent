import { useMemo, useState } from "react";
import {
  DataAccessConfigError,
  type AuthSession,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type SignInScreenProps = {
  onSignedIn: (session: AuthSession) => void;
  onCreateAccount: () => void;
  onResetPassword: () => void;
};

export function SignInScreen({
  onSignedIn,
  onCreateAccount,
  onResetPassword,
}: SignInScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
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

    if (!dataAccess.ok) {
      setError(dataAccess.message);
      return;
    }

    setSubmitting(true);
    try {
      const result = await dataAccess.value.auth.signIn({ email, password });
      if (!result.ok) {
        setError(result.message);
        return;
      }

      onSignedIn(result.data);
    } catch {
      setError("Unable to sign in. Check your connection and try again.");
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
        <Text style={styles.title}>Sign in</Text>
        <Text style={styles.body}>
          Enter the email address and password for your account.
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
          autoComplete="password"
          label="Password"
          onChangeText={setPassword}
          secureTextEntry
          value={password}
        />
        {error ? (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            {error}
          </Text>
        ) : null}
        <PrimaryButton
          disabled={submitting}
          label={submitting ? "Signing in…" : "Sign in"}
          onPress={() => {
            void onSubmit();
          }}
        />
        <Pressable
          accessibilityRole="button"
          onPress={onResetPassword}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Reset your password</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={onCreateAccount}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Create an account</Text>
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
  link: {
    justifyContent: "center",
    marginTop: 8,
    minHeight: 44,
  },
  linkLabel: {
    color: brandTokens.dark,
    fontSize: 16,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
