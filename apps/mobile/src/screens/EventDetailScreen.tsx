import { useEffect, useState } from "react";
import {
  DataAccessConfigError,
  allocatedTotal,
  formatPenceAsGbp,
  parseGbpToPence,
  unallocatedAmount,
  type Pot,
  type PotAllocation,
  type RecordedEvent,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";

type EventDetailScreenProps = {
  userId: string;
  event: RecordedEvent;
  onBack: () => void;
  onEdit: () => void;
  onDeleted: () => void;
};

export function EventDetailScreen({
  userId,
  event,
  onBack,
  onEdit,
  onDeleted,
}: EventDetailScreenProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pots, setPots] = useState<Pot[]>([]);
  const [allocations, setAllocations] = useState<PotAllocation[]>([]);
  const [amountByPot, setAmountByPot] = useState<Record<string, string>>({});
  const [moveTargetByAllocation, setMoveTargetByAllocation] = useState<
    Record<string, string>
  >({});

  async function loadAllocations() {
    try {
      const dataAccess = createMobileDataAccess();
      const potsResult = await dataAccess.pots.listPots(userId);
      if (!potsResult.ok) {
        setError(potsResult.message);
        return;
      }
      const allocationResult = await dataAccess.pots.listEventAllocations(
        userId,
        event.id,
      );
      if (!allocationResult.ok) {
        setError(allocationResult.message);
        return;
      }
      setPots(potsResult.data);
      setAllocations(allocationResult.data);
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your pots could not be loaded. Check your connection and try again.",
      );
    }
  }

  useEffect(() => {
    void loadAllocations();
  }, [event.id, userId]);

  async function deleteEvent() {
    setError(null);
    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.recording.deleteEvent(userId, event.id);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      onDeleted();
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your recorded amount could not be saved. Check your connection and try again.",
      );
    }
  }

  async function allocate(potId: string) {
    setError(null);
    const amountPence = parseGbpToPence(amountByPot[potId] ?? "");
    if (amountPence === null) {
      setError("Enter an allocation in pounds and pence, such as 1.20.");
      return;
    }

    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.pots.allocateToPots(userId, event.id, [
        { potId, amountPence },
      ]);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setAmountByPot((current) => ({ ...current, [potId]: "" }));
      await loadAllocations();
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your pot change could not be saved. Check your connection and try again.",
      );
    }
  }

  async function move(allocationId: string) {
    setError(null);
    const targetPotId = moveTargetByAllocation[allocationId];
    if (!targetPotId) {
      setError("Choose a pot to move this allocation to.");
      return;
    }

    try {
      const dataAccess = createMobileDataAccess();
      const result = await dataAccess.pots.moveAllocation(
        userId,
        allocationId,
        targetPotId,
      );
      if (!result.ok) {
        setError(result.message);
        return;
      }
      await loadAllocations();
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your pot change could not be saved. Check your connection and try again.",
      );
    }
  }

  const allocated = allocatedTotal(allocations);
  const unallocated = unallocatedAmount(event.confirmedAmountPence, allocations);
  const activePots = pots.filter((pot) => pot.status === "active");

  function potName(potId: string): string {
    return pots.find((pot) => pot.id === potId)?.name ?? "Pot";
  }

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>{event.displayName}</Text>
      <Text style={styles.body}>
        {formatPenceAsGbp(event.confirmedAmountPence)} recorded on{" "}
        {event.eventDate}. This is not money held by Unspent.
      </Text>
      <Text style={styles.body}>
        {event.eventKind === "avoided_purchase"
          ? "Avoided purchase"
          : "Lower-cost alternative"}
      </Text>
      <Text style={styles.body}>
        Expected spend · {formatPenceAsGbp(event.expectedSpendPence)}
      </Text>
      <Text style={styles.body}>
        Actual spend · {formatPenceAsGbp(event.actualSpendPence)}
      </Text>
      <Text style={styles.body}>Quantity · {event.quantity}</Text>
      <Text style={styles.section}>Allocations</Text>
      <Text style={styles.body}>
        Allocated · {formatPenceAsGbp(allocated)}. Unallocated ·{" "}
        {formatPenceAsGbp(unallocated)}. An allocation does not create another
        unspent amount.
      </Text>
      {allocations.map((allocation) => (
        <View key={allocation.id} style={styles.card}>
          <Text style={styles.body}>
            {potName(allocation.potId)} ·{" "}
            {formatPenceAsGbp(allocation.amountPence)}
          </Text>
          {activePots
            .filter((pot) => pot.id !== allocation.potId)
            .map((pot) => (
              <Pressable
                accessibilityRole="button"
                key={pot.id}
                onPress={() => {
                  setMoveTargetByAllocation((current) => ({
                    ...current,
                    [allocation.id]: pot.id,
                  }));
                }}
                style={styles.choice}
              >
                <Text style={styles.choiceLabel}>
                  {moveTargetByAllocation[allocation.id] === pot.id
                    ? "Selected: "
                    : ""}
                  Move to {pot.name}
                </Text>
              </Pressable>
            ))}
          {activePots.some((pot) => pot.id !== allocation.potId) ? (
            <PrimaryButton
              label="Move this allocation"
              onPress={() => {
                void move(allocation.id);
              }}
            />
          ) : null}
        </View>
      ))}
      {activePots.length === 0 ? (
        <Text style={styles.body}>
          Create a pot before allocating this recorded amount.
        </Text>
      ) : (
        activePots.map((pot) => (
          <View key={pot.id} style={styles.card}>
            <AuthField
              keyboardType="decimal-pad"
              label={`Allocate to ${pot.name}`}
              onChangeText={(value) => {
                setAmountByPot((current) => ({ ...current, [pot.id]: value }));
              }}
              value={amountByPot[pot.id] ?? ""}
            />
            <PrimaryButton
              label={`Save allocation to ${pot.name}`}
              onPress={() => {
                void allocate(pot.id);
              }}
            />
          </View>
        ))
      )}
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      {event.includedInAccountTransfer ? (
        <Text style={styles.body}>
          This event is included in an account transfer, so it cannot be changed.
        </Text>
      ) : (
        <>
          <PrimaryButton label="Update this amount" onPress={onEdit} />
          <View style={styles.spacer} />
          {confirmDelete ? (
            <PrimaryButton
              label="Confirm delete"
              onPress={() => {
                void deleteEvent();
              }}
            />
          ) : (
            <PrimaryButton
              label="Delete this amount"
              onPress={() => {
                setConfirmDelete(true);
              }}
            />
          )}
        </>
      )}
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.link}>
        <Text style={styles.linkLabel}>Back to history</Text>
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
  card: {
    borderColor: brandTokens.dark,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    padding: 12,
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
