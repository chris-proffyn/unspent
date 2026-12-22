import { useEffect, useState } from "react";
import {
  DataAccessConfigError,
  formatPenceAsGbp,
  parseGbpToPence,
  type Pot,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type PotsScreenProps = {
  userId: string;
  onBack: () => void;
  onOpenPot: (pot: Pot) => void;
};

export function PotsScreen({ userId, onBack, onOpenPot }: PotsScreenProps) {
  const [pots, setPots] = useState<Pot[]>([]);
  const [name, setName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function loadPots() {
    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.pots.listPots(userId);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setPots(result.data);
      setError(null);
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your pots could not be loaded. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadPots();
  }, [userId]);

  async function createPot() {
    setSaving(true);
    setError(null);
    const targetAmountPence = targetAmount.trim()
      ? parseGbpToPence(targetAmount)
      : null;
    if (targetAmount.trim() && targetAmountPence === null) {
      setSaving(false);
      setError("Enter a target amount in pounds and pence, or leave it blank.");
      return;
    }

    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.pots.createPot(userId, {
        name,
        targetAmountPence,
        targetDate: targetDate.trim() || null,
      });
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setName("");
      setTargetAmount("");
      setTargetDate("");
      await loadPots();
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your pot change could not be saved. Check your connection and try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  const active = pots.filter((pot) => pot.status === "active");
  const archived = pots.filter((pot) => pot.status === "archived");

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>Your pots</Text>
      <Text style={styles.body}>
        A pot is a personal goal. Creating a pot does not create a bank account
        and does not record an unspent amount. Allocated amounts stay distinct
        from recorded amounts. Unspent does not hold this money.
      </Text>
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      {loading ? <Text style={styles.body}>Loading your pots…</Text> : null}
      {!loading && active.length === 0 ? (
        <Text style={styles.body}>You have no active pots yet.</Text>
      ) : null}
      {active.map((pot) => (
        <Pressable
          accessibilityRole="button"
          key={pot.id}
          onPress={() => {
            onOpenPot(pot);
          }}
          style={styles.card}
        >
          <Text style={styles.cardTitle}>{pot.name}</Text>
          <Text style={styles.body}>
            Allocated · {formatPenceAsGbp(pot.allocatedPence)}
          </Text>
          {pot.targetAmountPence ? (
            <Text style={styles.body}>
              Target · {formatPenceAsGbp(pot.targetAmountPence)}
              {pot.allocatedPence > pot.targetAmountPence
                ? " · above target"
                : ""}
            </Text>
          ) : (
            <Text style={styles.body}>No target amount</Text>
          )}
        </Pressable>
      ))}
      {archived.length > 0 ? (
        <>
          <Text style={styles.section}>Archived pots</Text>
          {archived.map((pot) => (
            <Pressable
              accessibilityRole="button"
              key={pot.id}
              onPress={() => {
                onOpenPot(pot);
              }}
              style={styles.card}
            >
              <Text style={styles.cardTitle}>{pot.name}</Text>
              <Text style={styles.body}>
                Allocated · {formatPenceAsGbp(pot.allocatedPence)} · archived
              </Text>
            </Pressable>
          ))}
        </>
      ) : null}
      <Text style={styles.section}>Create a pot</Text>
      <AuthField label="Pot name" onChangeText={setName} value={name} />
      <AuthField
        keyboardType="decimal-pad"
        label="Target amount (optional)"
        onChangeText={setTargetAmount}
        value={targetAmount}
      />
      <AuthField
        label="Target date YYYY-MM-DD (optional)"
        onChangeText={setTargetDate}
        value={targetDate}
      />
      <PrimaryButton
        disabled={saving}
        label="Create pot"
        onPress={() => {
          void createPot();
        }}
      />
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.link}>
        <Text style={styles.linkLabel}>Back to workspace</Text>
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
  section: {
    color: brandTokens.dark,
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
    marginTop: 8,
  },
  body: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  card: {
    borderColor: brandTokens.dark,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    minHeight: 44,
    padding: 12,
  },
  cardTitle: {
    color: brandTokens.dark,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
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
