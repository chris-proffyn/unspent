import { useState } from "react";
import { DataAccessConfigError } from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { getAccountDeletionError } from "@unspent/utils";
import {
  Linking,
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

const PRIVACY_NOTICE_URL = "https://proffyn.com/privacy-policy/";

type SettingsScreenProps = {
  onBack: () => void;
  onDeleted: () => void;
};

export function SettingsScreen({ onBack, onDeleted }: SettingsScreenProps) {
  const [confirmed, setConfirmed] = useState(false);
  const [typedConfirmation, setTypedConfirmation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onDeleteAccount() {
    setError(null);

    const deletionError = getAccountDeletionError({
      confirmed,
      typedConfirmation,
    });
    if (deletionError) {
      setError(deletionError);
      return;
    }

    setSubmitting(true);
    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.auth.deleteAccount();
      if (!result.ok) {
        setError(result.message);
        return;
      }

      onDeleted();
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Unable to delete your account. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>Account settings</Text>
      <Text style={styles.sectionTitle}>Notification preferences</Text>
      <Text style={styles.body}>
        Reminder settings will appear here when notification rules are agreed.
        You can keep using Unspent without setting them now.
      </Text>
      <Text style={styles.sectionTitle}>Your data</Text>
      <Text style={styles.body}>
        You can see your information in the normal Unspent screens. For a data
        request, use the privacy notice.
      </Text>
      <Pressable
        accessibilityRole="link"
        onPress={() => {
          void Linking.openURL(PRIVACY_NOTICE_URL);
        }}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Read the privacy notice</Text>
      </Pressable>
      <Text style={styles.sectionTitle}>Delete account</Text>
      <Text style={styles.body}>
        Deletion is immediate and cannot be undone. No account data is kept
        afterwards.
      </Text>
      <CheckRow
        checked={confirmed}
        label="I understand that deleting my account is permanent"
        onToggle={() => {
          setConfirmed((current) => !current);
        }}
      />
      <AuthField
        autoCapitalize="none"
        label="Type confirm to delete"
        onChangeText={setTypedConfirmation}
        value={typedConfirmation}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      <PrimaryButton
        disabled={submitting}
        label={submitting ? "Deleting account…" : "Delete account"}
        onPress={() => {
          void onDeleteAccount();
        }}
      />
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.link}>
        <Text style={styles.linkLabel}>Back to workspace</Text>
      </Pressable>
      <View />
    </ScrollView>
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
    marginBottom: 24,
  },
  sectionTitle: {
    color: brandTokens.dark,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 8,
  },
  body: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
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
