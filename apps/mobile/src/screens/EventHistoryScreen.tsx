import { useEffect, useState } from "react";
import {
  DataAccessConfigError,
  formatPenceAsGbp,
  type RecordedEvent,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { BrandHeader } from "../components/BrandHeader";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type EventHistoryScreenProps = {
  userId: string;
  onBack: () => void;
  onOpenEvent: (event: RecordedEvent) => void;
};

export function EventHistoryScreen({
  userId,
  onBack,
  onOpenEvent,
}: EventHistoryScreenProps) {
  const [events, setEvents] = useState<RecordedEvent[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadEvents() {
      try {
        const dataAccess = createMobileDataAccess();
        const result = await dataAccess.recording.listEvents(userId);
        if (cancelled) {
          return;
        }
        if (!result.ok) {
          setError(result.message);
          return;
        }
        setEvents(result.data);
      } catch (caught) {
        if (!cancelled) {
          setError(
            caught instanceof DataAccessConfigError
              ? caught.message
              : "Your recorded amounts could not be loaded. Check your connection and try again.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadEvents();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>Recorded amounts</Text>
      <Text style={styles.body}>
        These are confirmed unspent amounts. They are not money held by Unspent.
      </Text>
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      {loading ? <Text style={styles.body}>Loading recorded amounts…</Text> : null}
      {!loading && events.length === 0 && !error ? (
        <Text style={styles.body}>You have not recorded an unspent amount yet.</Text>
      ) : null}
      {events.map((event) => (
        <Pressable
          accessibilityRole="button"
          key={event.id}
          onPress={() => {
            onOpenEvent(event);
          }}
          style={styles.row}
        >
          <Text style={styles.rowLabel}>{event.displayName}</Text>
          <Text style={styles.body}>
            {event.eventDate} · {formatPenceAsGbp(event.confirmedAmountPence)}
          </Text>
        </Pressable>
      ))}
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
  body: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  row: {
    marginBottom: 12,
    minHeight: 56,
  },
  rowLabel: {
    color: brandTokens.dark,
    fontSize: 16,
    fontWeight: "600",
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
