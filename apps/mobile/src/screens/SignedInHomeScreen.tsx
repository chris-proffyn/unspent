import { useEffect, useState } from "react";
import { DataAccessConfigError } from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BrandHeader } from "../components/BrandHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type SignedInHomeScreenProps = {
  email: string | null;
  userId: string;
  onOpenCatalogue: () => void;
  onOpenDashboard: () => void;
  onOpenHistory: () => void;
  onOpenPots: () => void;
  onOpenRecurrence: () => void;
  onOpenEncouragement: () => void;
  onOpenQuestionnaire: () => void;
  onOpenSettings: () => void;
  onSignOut: () => void;
};

export function SignedInHomeScreen({
  email,
  userId,
  onOpenCatalogue,
  onOpenDashboard,
  onOpenHistory,
  onOpenPots,
  onOpenRecurrence,
  onOpenEncouragement,
  onOpenQuestionnaire,
  onOpenSettings,
  onSignOut,
}: SignedInHomeScreenProps) {
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);
  const [workspaceReady, setWorkspaceReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadWorkspace() {
      try {
        const dataAccess = createMobileDataAccess();
        const result = await dataAccess.workspace.loadOrCreateProfile(userId);
        if (cancelled) {
          return;
        }

        if (!result.ok) {
          setWorkspaceError(result.message);
          setWorkspaceReady(false);
          return;
        }

        setWorkspaceError(null);
        setWorkspaceReady(true);
      } catch (caught) {
        if (cancelled) {
          return;
        }

        setWorkspaceError(
          caught instanceof DataAccessConfigError
            ? caught.message
            : "Unable to open your workspace. Check your connection and try again.",
        );
        setWorkspaceReady(false);
      }
    }

    void loadWorkspace();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <View style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>Your workspace</Text>
      <Text style={styles.body}>
        You are signed in{email ? ` as ${email}` : ""}. Your records stay in
        this private workspace.
      </Text>
      {workspaceError ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {workspaceError}
        </Text>
      ) : null}
      {!workspaceReady && !workspaceError ? (
        <Text style={styles.body}>Opening your private workspace…</Text>
      ) : null}
      <PrimaryButton label="Your totals" onPress={onOpenDashboard} />
      <View style={styles.spacer} />
      <PrimaryButton label="Browse catalogue" onPress={onOpenCatalogue} />
      <View style={styles.spacer} />
      <PrimaryButton label="Recorded amounts" onPress={onOpenHistory} />
      <View style={styles.spacer} />
      <PrimaryButton label="Your pots" onPress={onOpenPots} />
      <View style={styles.spacer} />
      <PrimaryButton
        label="Recurring opportunities"
        onPress={onOpenRecurrence}
      />
      <View style={styles.spacer} />
      <PrimaryButton
        label="Everyday examples"
        onPress={onOpenEncouragement}
      />
      <View style={styles.spacer} />
      <PrimaryButton
        label="Review questionnaire"
        onPress={onOpenQuestionnaire}
      />
      <Pressable
        accessibilityRole="button"
        onPress={onOpenSettings}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Account settings</Text>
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
  spacer: {
    height: 12,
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
