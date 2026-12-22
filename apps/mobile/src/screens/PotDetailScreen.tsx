import { useEffect, useState } from "react";
import {
  DataAccessConfigError,
  formatPenceAsGbp,
  parseGbpToPence,
  type Pot,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type PotDetailScreenProps = {
  userId: string;
  pot: Pot;
  onBack: () => void;
  onChanged: () => void;
};

export function PotDetailScreen({
  userId,
  pot,
  onBack,
  onChanged,
}: PotDetailScreenProps) {
  const [name, setName] = useState(pot.name);
  const [targetAmount, setTargetAmount] = useState(
    pot.targetAmountPence ? (pot.targetAmountPence / 100).toFixed(2) : "",
  );
  const [targetDate, setTargetDate] = useState(pot.targetDate ?? "");
  const [current, setCurrent] = useState(pot);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function refresh() {
      try {
        const dataAccess = createMobileDataAccess();
        const result = await dataAccess.pots.listPots(userId);
        if (cancelled || !result.ok) {
          if (!result.ok) {
            setError(result.message);
          }
          return;
        }
        const next = result.data.find((item) => item.id === pot.id);
        if (next) {
          setCurrent(next);
        }
      } catch (caught) {
        if (!cancelled) {
          setError(
            caught instanceof DataAccessConfigError
              ? caught.message
              : "Your pots could not be loaded. Check your connection and try again.",
          );
        }
      }
    }

    void refresh();
    return () => {
      cancelled = true;
    };
  }, [pot.id, userId]);

  async function save() {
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
      const result = await dataAccess.pots.updatePot(userId, current.id, {
        name,
        targetAmountPence,
        targetDate: targetDate.trim() || null,
      });
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setCurrent(result.data);
      onChanged();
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

  async function archive() {
    setSaving(true);
    setError(null);
    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.pots.archivePot(userId, current.id);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setCurrent(result.data);
      onChanged();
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

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>{current.name}</Text>
      <Text style={styles.body}>
        Allocated · {formatPenceAsGbp(current.allocatedPence)}. This is not money
        held by Unspent.
      </Text>
      {current.targetAmountPence ? (
        <Text style={styles.body}>
          Target · {formatPenceAsGbp(current.targetAmountPence)}
          {current.allocatedPence > current.targetAmountPence
            ? " · above target"
            : ""}
        </Text>
      ) : null}
      {current.targetDate ? (
        <Text style={styles.body}>Target date · {current.targetDate}</Text>
      ) : null}
      {current.status === "archived" ? (
        <Text style={styles.body}>
          This pot is archived. It keeps its history and cannot receive new
          allocations.
        </Text>
      ) : null}
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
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
        label="Save pot changes"
        onPress={() => {
          void save();
        }}
      />
      {current.status === "active" ? (
        <>
          <View style={styles.spacer} />
          <PrimaryButton
            disabled={saving}
            label="Archive this pot"
            onPress={() => {
              void archive();
            }}
          />
        </>
      ) : null}
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.link}>
        <Text style={styles.linkLabel}>Back to pots</Text>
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
