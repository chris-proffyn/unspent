import { useMemo, useState } from "react";
import { DataAccessConfigError } from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BrandHeader } from "../components/BrandHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type VerifyEmailScreenProps = {
  email: string | null;
  onRefresh: () => void;
  onSignOut: () => void;
};

export function VerifyEmailScreen({
  email,
  onRefresh,
  onSignOut,
}: VerifyEmailScreenProps) {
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

  async function onResend() {
    setError(null);
    setStatus(null);

    if (!email) {
      setError("Enter the email address for your account, then try again.");
      return;
    }

    if (!dataAccess.ok) {
      setError(dataAccess.message);
      return;
    }

    setSubmitting(true);
    try {
      const result = await dataAccess.value.auth.resendVerificationEmail({
        email,
      });
      if (!result.ok) {
        setError(result.message);
        return;
      }

      setStatus("Verification email sent. Check your inbox, then try again.");
    } catch {
      setError(
        "Unable to send the verification email. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>Verify your email</Text>
      <Text style={styles.body}>
        Check {email ?? "your email"} for a verification message, then return
        here to continue.
      </Text>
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
      <PrimaryButton
        disabled={submitting}
        label={submitting ? "Sending…" : "Resend verification email"}
        onPress={() => {
          void onResend();
        }}
      />
      <Pressable
        accessibilityRole="button"
        onPress={onRefresh}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>I have verified my email</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={onSignOut}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: brandTokens.light,
    flex: 1,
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
