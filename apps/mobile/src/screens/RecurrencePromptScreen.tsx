import { useState } from "react";
import {
  DataAccessConfigError,
  formatPenceAsGbp,
  parseGbpToPence,
  type DuePrompt,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type RecurrencePromptScreenProps = {
  userId: string;
  prompt: DuePrompt;
  onFinished: () => void;
};

export function RecurrencePromptScreen({
  userId,
  prompt,
  onFinished,
}: RecurrencePromptScreenProps) {
  const [amount, setAmount] = useState(
    (prompt.opportunity.usualAmountPence / 100).toFixed(2),
  );
  const [error, setError] = useState<string | null>(null);
  const [repeatNeeded, setRepeatNeeded] = useState(false);

  async function confirm(confirmRepeat: boolean) {
    setError(null);
    const amountPence = parseGbpToPence(amount);
    if (amountPence === null) {
      setError("Enter the confirmed amount in pounds and pence, such as 3.20.");
      return;
    }

    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.recurrence.confirmOccurrence(
        userId,
        prompt.opportunity.id,
        prompt.occurrenceKey,
        amountPence,
        confirmRepeat,
      );
      if (!result.ok) {
        if (result.message.includes("already recorded this item")) {
          setRepeatNeeded(true);
        }
        setError(result.message);
        return;
      }
      onFinished();
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your recurring opportunity could not be saved. Check your connection and try again.",
      );
    }
  }

  async function respond(response: "declined" | "dismissed") {
    setError(null);
    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.recurrence.respondWithoutRecording(
        userId,
        prompt.opportunity.id,
        prompt.occurrenceKey,
        response,
      );
      if (!result.ok) {
        setError(result.message);
        return;
      }
      onFinished();
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your recurring opportunity could not be saved. Check your connection and try again.",
      );
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>Did you skip this today?</Text>
      <Text style={styles.body}>
        {prompt.opportunity.displayName} · usual amount{" "}
        {formatPenceAsGbp(prompt.opportunity.usualAmountPence)}. Confirm only if
        you want to record a saving. This does not move money.
      </Text>
      <AuthField
        keyboardType="decimal-pad"
        label="Confirmed amount in pounds"
        onChangeText={setAmount}
        value={amount}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      <PrimaryButton
        label="Confirm this saving"
        onPress={() => {
          void confirm(false);
        }}
      />
      {repeatNeeded ? (
        <View style={styles.spacer}>
          <PrimaryButton
            label="Record it again"
            onPress={() => {
              void confirm(true);
            }}
          />
        </View>
      ) : null}
      <View style={styles.spacer} />
      <PrimaryButton
        label="I did not make this saving"
        onPress={() => {
          void respond("declined");
        }}
      />
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          void respond("dismissed");
        }}
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Dismiss for now</Text>
      </Pressable>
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
    marginBottom: 16,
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
