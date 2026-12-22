import { useEffect, useState } from "react";
import {
  DataAccessConfigError,
  formatPenceAsGbp,
  type DashboardTotals,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { BrandHeader } from "../components/BrandHeader";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type DashboardScreenProps = {
  userId: string;
  onBack: () => void;
};

export function DashboardScreen({ userId, onBack }: DashboardScreenProps) {
  const [totals, setTotals] = useState<DashboardTotals | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadTotals() {
      try {
        const dataAccess = createMobileDataAccess();
        const result = await dataAccess.dashboard.loadTotals(userId);
        if (cancelled) {
          return;
        }
        if (!result.ok) {
          setTotals(null);
          setError(result.message);
          return;
        }
        setTotals(result.data);
        setError(null);
      } catch (caught) {
        if (!cancelled) {
          setTotals(null);
          setError(
            caught instanceof DataAccessConfigError
              ? caught.message
              : "Your totals could not be loaded. Check your connection and try again.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadTotals();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>Your totals</Text>
      <Text style={styles.body}>
        These totals use your device local time. Recorded amounts and allocated
        amounts are shown separately. They are not money held by Unspent.
      </Text>
      {loading ? <Text style={styles.body}>Loading your totals…</Text> : null}
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      {totals ? (
        <>
          <Text style={styles.section}>Recorded amounts</Text>
          <Text style={styles.body}>
            Today · {formatPenceAsGbp(totals.recorded.dayPence)}
          </Text>
          <Text style={styles.body}>
            This week · {formatPenceAsGbp(totals.recorded.weekPence)}
          </Text>
          <Text style={styles.body}>
            This month · {formatPenceAsGbp(totals.recorded.monthPence)}
          </Text>
          <Text style={styles.body}>
            Lifetime · {formatPenceAsGbp(totals.recorded.lifetimePence)}
          </Text>
          <Text style={styles.section}>Allocated amounts</Text>
          <Text style={styles.body}>
            Today · {formatPenceAsGbp(totals.allocated.dayPence)}
          </Text>
          <Text style={styles.body}>
            This week · {formatPenceAsGbp(totals.allocated.weekPence)}
          </Text>
          <Text style={styles.body}>
            This month · {formatPenceAsGbp(totals.allocated.monthPence)}
          </Text>
          <Text style={styles.body}>
            Lifetime · {formatPenceAsGbp(totals.allocated.lifetimePence)}
          </Text>
        </>
      ) : null}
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
  },
  body: {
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
