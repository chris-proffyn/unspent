import { useMemo, useState } from "react";
import { DataAccessConfigError } from "@unspent/data";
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

type ResetPasswordScreenProps = {
  onBackToSignIn: () => void;
};

export function ResetPasswordScreen({
  onBackToSignIn,
}: ResetPasswordScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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

  async function onRequestReset() {
    setError(null);
    setStatus(null);

    if (!dataAccess.ok) {
      setError(dataAccess.message);
      return;
    }

    setSubmitting(true);
    try {
      const result = await dataAccess.value.auth.requestPasswordReset({ email });
      if (!result.ok) {
        setError(result.message);
        return;
      }

      setStatus(
        "If that email can receive messages, a reset link is on its way. If you cannot reach the account email, the account cannot be recovered.",
      );
    } catch {
      setError(
        "Unable to request a password reset. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function onUpdatePassword() {
    setError(null);
    setStatus(null);

    if (!dataAccess.ok) {
      setError(dataAccess.message);
      return;
    }

    setSubmitting(true);
    try {
      const result = await dataAccess.value.auth.updatePassword({ password });
      if (!result.ok) {
        setError(result.message);
        return;
      }

      setStatus("Password updated. Sign in with your new password.");
    } catch {
      setError(
        "Unable to update your password. Open the reset link from your email and try again.",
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
        <Text style={styles.title}>Reset your password</Text>
        <Text style={styles.body}>
          Request a reset email, then set a new password in the app. There is no
          other recovery method.
        </Text>
        <AuthField
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          label="Email address"
          onChangeText={setEmail}
          value={email}
        />
        <PrimaryButton
          disabled={submitting}
          label={submitting ? "Sending…" : "Send reset email"}
          onPress={() => {
            void onRequestReset();
          }}
        />
        <AuthField
          autoComplete="new-password"
          label="New password"
          onChangeText={setPassword}
          secureTextEntry
          value={password}
        />
        <PrimaryButton
          disabled={submitting}
          label={submitting ? "Updating…" : "Update password"}
          onPress={() => {
            void onUpdatePassword();
          }}
        />
        {error ? (
          <Text accessibilityLiveRegion="polite" style={styles.message}>
            {error}
          </Text>
        ) : null}
        {status ? (
          <Text accessibilityLiveRegion="polite" style={styles.message}>
            {status}
          </Text>
        ) : null}
        <Pressable
          accessibilityRole="button"
          onPress={onBackToSignIn}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Back to sign in</Text>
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
  message: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 16,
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
