import { useEffect, useState } from "react";
import {
  DataAccessConfigError,
  formatPenceAsGbp,
  parseGbpToPence,
  type RecurrenceFrequency,
  type RecurringOpportunity,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { CheckRow } from "../components/CheckRow";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";
import * as Notifications from "expo-notifications";

type RecurrenceScreenProps = {
  userId: string;
  onBack: () => void;
};

const WEEKDAYS = [
  { value: 1, label: "Monday" },
  { value: 2, label: "Tuesday" },
  { value: 3, label: "Wednesday" },
  { value: 4, label: "Thursday" },
  { value: 5, label: "Friday" },
  { value: 6, label: "Saturday" },
  { value: 7, label: "Sunday" },
];

export function RecurrenceScreen({ userId, onBack }: RecurrenceScreenProps) {
  const [opportunities, setOpportunities] = useState<RecurringOpportunity[]>(
    [],
  );
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [frequency, setFrequency] = useState<RecurrenceFrequency>("daily");
  const [dueWeekday, setDueWeekday] = useState(1);
  const [dueDay, setDueDay] = useState("1");
  const [dueTime, setDueTime] = useState("09:00");
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  async function load() {
    try {
      const dataAccess = createMobileDataAccess();
      const listed = await dataAccess.recurrence.listOpportunities(userId);
      if (!listed.ok) {
        setError(listed.message);
        return;
      }
      const preferences = await dataAccess.recurrence.loadPreferences(userId);
      if (!preferences.ok) {
        setError(preferences.message);
        return;
      }
      setOpportunities(listed.data);
      setNotificationsEnabled(preferences.data.notificationsEnabled);
      setError(null);
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your recurring opportunities could not be loaded. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, [userId]);

  async function createOpportunity() {
    setSaving(true);
    setError(null);
    const usualAmountPence = parseGbpToPence(amount);
    if (usualAmountPence === null) {
      setSaving(false);
      setError("Enter a usual amount in pounds and pence, such as 3.20.");
      return;
    }

    try {
      const dataAccess = createMobileDataAccess();
      const input = {
        itemKey: null,
        itemCode: null,
        displayName: name,
        categoryKey: null,
        usualAmountPence,
        frequency,
        dueWeekday: frequency === "weekly" ? dueWeekday : null,
        dueDayOfMonth: frequency === "monthly" ? Number(dueDay) : null,
        dueTime,
        notificationsEnabled,
      };
      const result = editingId
        ? await dataAccess.recurrence.updateOpportunity(userId, editingId, input)
        : await dataAccess.recurrence.createOpportunity(userId, input);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setName("");
      setAmount("");
      setEditingId(null);
      await load();
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your recurring opportunity could not be saved. Check your connection and try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function setStatus(
    opportunityId: string,
    status: "active" | "paused" | "discontinued",
  ) {
    setError(null);
    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.recurrence.setOpportunityStatus(
        userId,
        opportunityId,
        status,
      );
      if (!result.ok) {
        setError(result.message);
        return;
      }
      await load();
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your recurring opportunity could not be saved. Check your connection and try again.",
      );
    }
  }

  async function savePreferences(enabled: boolean) {
    setError(null);
    let notificationsEnabled = enabled;
    if (enabled) {
      try {
        const permission = await Notifications.requestPermissionsAsync();
        notificationsEnabled = permission.granted;
        if (!permission.granted) {
          setError(
            "Device notifications were not allowed. In-app prompts will still appear.",
          );
        }
      } catch {
        notificationsEnabled = false;
        setError(
          "Device notifications are not available here. In-app prompts will still appear.",
        );
      }
    }

    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.recurrence.savePreferences(
        userId,
        notificationsEnabled,
        notificationsEnabled ? "chosen_routines" : "no_reminders",
      );
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setNotificationsEnabled(result.data.notificationsEnabled);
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
      <Text style={styles.title}>Recurring opportunities</Text>
      <Text style={styles.body}>
        Creating an opportunity does not record an unspent amount. A missed,
        dismissed or declined prompt does not record a saving. Unspent does not
        hold this money.
      </Text>
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      {loading ? (
        <Text style={styles.body}>Loading your recurring opportunities…</Text>
      ) : null}
      {opportunities.map((opportunity) => (
        <View key={opportunity.id} style={styles.card}>
          <Text style={styles.cardTitle}>{opportunity.displayName}</Text>
          <Text style={styles.body}>
            {opportunity.frequency} · {formatPenceAsGbp(opportunity.usualAmountPence)}{" "}
            · {opportunity.dueTime} · {opportunity.status}
          </Text>
          {opportunity.status !== "discontinued" ? (
            <PrimaryButton
              label="Change this opportunity"
              onPress={() => {
                setEditingId(opportunity.id);
                setName(opportunity.displayName);
                setAmount((opportunity.usualAmountPence / 100).toFixed(2));
                setFrequency(opportunity.frequency);
                setDueWeekday(opportunity.dueWeekday ?? 1);
                setDueDay(String(opportunity.dueDayOfMonth ?? 1));
                setDueTime(opportunity.dueTime);
              }}
            />
          ) : null}
          {opportunity.status === "active" ? (
            <PrimaryButton
              label="Pause this opportunity"
              onPress={() => {
                void setStatus(opportunity.id, "paused");
              }}
            />
          ) : null}
          {opportunity.status === "paused" ? (
            <PrimaryButton
              label="Resume this opportunity"
              onPress={() => {
                void setStatus(opportunity.id, "active");
              }}
            />
          ) : null}
          {opportunity.status !== "discontinued" ? (
            <>
              <View style={styles.spacer} />
              <PrimaryButton
                label="Discontinue this opportunity"
                onPress={() => {
                  void setStatus(opportunity.id, "discontinued");
                }}
              />
            </>
          ) : null}
        </View>
      ))}
      <Text style={styles.section}>Reminder preferences</Text>
      <Text style={styles.body}>
        In-app prompts always appear. Device notifications are optional and need
        OS permission. A reminder preference is not OS permission.
      </Text>
      <CheckRow
        checked={notificationsEnabled}
        label="Offer device notifications for due opportunities"
        onToggle={() => {
          void savePreferences(!notificationsEnabled);
        }}
      />
      <Text style={styles.section}>
        {editingId ? "Change an opportunity" : "Create an opportunity"}
      </Text>
      <AuthField label="Opportunity name" onChangeText={setName} value={name} />
      <AuthField
        keyboardType="decimal-pad"
        label="Usual amount in pounds"
        onChangeText={setAmount}
        value={amount}
      />
      {(["daily", "weekly", "monthly"] as RecurrenceFrequency[]).map((item) => (
        <Pressable
          accessibilityRole="button"
          key={item}
          onPress={() => {
            setFrequency(item);
          }}
          style={styles.choice}
        >
          <Text style={styles.choiceLabel}>
            {frequency === item ? "Selected: " : ""}
            {item}
          </Text>
        </Pressable>
      ))}
      {frequency === "weekly"
        ? WEEKDAYS.map((day) => (
            <Pressable
              accessibilityRole="button"
              key={day.value}
              onPress={() => {
                setDueWeekday(day.value);
              }}
              style={styles.choice}
            >
              <Text style={styles.choiceLabel}>
                {dueWeekday === day.value ? "Selected: " : ""}
                {day.label}
              </Text>
            </Pressable>
          ))
        : null}
      {frequency === "monthly" ? (
        <AuthField
          label="Due day of the month"
          onChangeText={setDueDay}
          value={dueDay}
        />
      ) : null}
      <AuthField
        label="Due time HH:MM"
        onChangeText={setDueTime}
        value={dueTime}
      />
      <PrimaryButton
        disabled={saving}
        label={editingId ? "Save opportunity changes" : "Create opportunity"}
        onPress={() => {
          void createOpportunity();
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
    padding: 12,
  },
  cardTitle: {
    color: brandTokens.dark,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  choice: {
    justifyContent: "center",
    marginBottom: 8,
    minHeight: 44,
  },
  choiceLabel: {
    color: brandTokens.dark,
    fontSize: 16,
    fontWeight: "600",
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
