import { useEffect, useMemo, useState } from "react";
import {
  DataAccessConfigError,
  buildCatalogueComparison,
  calculateRecordedAmount,
  formatPenceAsGbp,
  itemCodeFromCatalogueKey,
  localToday,
  parseGbpToPence,
  reinforcementAfterRecording,
  type AllocationReduction,
  type BenefitBasis,
  type PotAllocation,
  type PublishedCatalogueItem,
  type RecordedEvent,
  type RecordingKind,
  type RecordingProvenance,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AuthField } from "../components/AuthField";
import { BrandHeader } from "../components/BrandHeader";
import { PrimaryButton } from "../components/PrimaryButton";
import { createMobileDataAccess } from "../auth/mobileDataAccess";
import type { CatalogueSelection } from "./CatalogueScreen";

type RecordEventScreenProps = {
  userId: string;
  item: CatalogueSelection;
  existingEvent?: RecordedEvent | null;
  onBack: () => void;
  onSaved: () => void;
};

function penceToInput(amountPence: number): string {
  return (amountPence / 100).toFixed(2);
}

export function RecordEventScreen({
  userId,
  item,
  existingEvent = null,
  onBack,
  onSaved,
}: RecordEventScreenProps) {
  const submissionKey = useMemo(
    () => existingEvent?.submissionKey ?? `${Date.now()}-${Math.random()}`,
    [existingEvent],
  );
  const [published, setPublished] = useState<PublishedCatalogueItem | null>(null);
  const [kind, setKind] = useState<RecordingKind>(
    existingEvent?.eventKind ?? "avoided_purchase",
  );
  const [quantityInput, setQuantityInput] = useState(
    existingEvent ? String(existingEvent.quantity) : "1",
  );
  const [expectedInput, setExpectedInput] = useState(
    existingEvent ? penceToInput(existingEvent.expectedSpendPence) : "",
  );
  const [actualInput, setActualInput] = useState(
    existingEvent ? penceToInput(existingEvent.actualSpendPence) : "0.00",
  );
  const [eventDate, setEventDate] = useState(
    existingEvent?.eventDate ?? localToday(),
  );
  const [comparableConfirmed, setComparableConfirmed] = useState(
    existingEvent?.comparableQuantityConfirmed ?? false,
  );
  const [repeatNeeded, setRepeatNeeded] = useState(false);
  const [provenance, setProvenance] = useState<RecordingProvenance>(
    existingEvent?.provenance ?? "source_default",
  );
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedAmount, setSavedAmount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [allocations, setAllocations] = useState<PotAllocation[]>([]);
  const [reductionByAllocation, setReductionByAllocation] = useState<
    Record<string, string>
  >({});
  const [needsAllocationReduction, setNeedsAllocationReduction] =
    useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadDefaults() {
      try {
        const dataAccess = createMobileDataAccess();
        const itemCode =
          item.itemCode ?? itemCodeFromCatalogueKey(item.itemKey);
        let nextPublished: PublishedCatalogueItem | null = null;
        if (itemCode) {
          const publishedResult =
            await dataAccess.publishedCatalogue.getPublishedItem(
              userId,
              itemCode,
            );
          if (!publishedResult.ok) {
            setError(publishedResult.message);
            return;
          }
          nextPublished = publishedResult.data;
        }

        const overrideResult = await dataAccess.catalogue.getPriceOverride(
          userId,
          item.itemKey,
        );
        if (!overrideResult.ok) {
          setError(overrideResult.message);
          return;
        }

        if (cancelled) {
          return;
        }

        setPublished(nextPublished);
        if (existingEvent) {
          const allocationResult = await dataAccess.pots.listEventAllocations(
            userId,
            existingEvent.id,
          );
          if (!allocationResult.ok) {
            setError(allocationResult.message);
            return;
          }
          if (!cancelled) {
            setAllocations(allocationResult.data);
            setReductionByAllocation(
              Object.fromEntries(
                allocationResult.data.map((item) => [
                  item.id,
                  (item.amountPence / 100).toFixed(2),
                ]),
              ),
            );
          }
          return;
        }

        if (overrideResult.data) {
          setExpectedInput(penceToInput(overrideResult.data.amountPence));
          setProvenance("user_adjustment");
        } else if (nextPublished?.streetPricePence !== null && nextPublished) {
          setExpectedInput(penceToInput(nextPublished.streetPricePence));
          setProvenance(
            nextPublished.streetPriceBasis?.toLowerCase() === "estimate"
              ? "estimate"
              : "source_default",
          );
        } else if (item.itemKey.startsWith("custom:")) {
          const customResult = await dataAccess.catalogue.listCustomItems(userId);
          if (!customResult.ok) {
            setError(customResult.message);
            return;
          }
          const custom = customResult.data.find(
            (entry) => `custom:${entry.id}` === item.itemKey,
          );
          if (custom) {
            setExpectedInput(penceToInput(custom.amountPence));
            setProvenance("manual_entry");
          }
        } else {
          setProvenance("manual_entry");
        }
      } catch (caught) {
        if (!cancelled) {
          setError(
            caught instanceof DataAccessConfigError
              ? caught.message
              : "Your recorded amount could not be prepared. Check your connection and try again.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadDefaults();
    return () => {
      cancelled = true;
    };
  }, [existingEvent, item, userId]);

  const quantity = Number(quantityInput);
  const expectedPence = parseGbpToPence(expectedInput);
  const actualPence =
    kind === "avoided_purchase" ? 0 : parseGbpToPence(actualInput);
  const calculated =
    expectedPence !== null && actualPence !== null
      ? calculateRecordedAmount({
          eventKind: kind,
          expectedSpendPence: expectedPence,
          actualSpendPence: actualPence,
        })
      : null;
  const comparison = published ? buildCatalogueComparison(published) : null;
  const needsComparableQuantity =
    kind === "lower_cost_alternative" &&
    published?.equivalentUnits !== null &&
    (published?.equivalentUnits ?? 0) > 1;

  function benefitBasis(): BenefitBasis {
    if (kind === "avoided_purchase") {
      return "avoided";
    }

    if (
      published?.equivalentUnits &&
      published.alternativePackPricePence !== null &&
      quantity === published.equivalentUnits &&
      actualPence === published.alternativePackPricePence
    ) {
      return "pack_purchase";
    }

    return "unit_use";
  }

  async function save(confirmRepeat: boolean) {
    setError(null);
    setMessage(null);

    if (expectedPence === null || actualPence === null) {
      setError("Enter amounts in pounds and pence, such as 3.20.");
      return;
    }

    if (!Number.isFinite(quantity) || quantity <= 0) {
      setError("Enter a quantity greater than zero.");
      return;
    }

    try {
      const dataAccess = createMobileDataAccess();
      const payload = {
        itemKey: item.itemKey,
        itemCode: item.itemCode,
        displayName: item.label,
        categoryKey: item.categoryKey,
        eventKind: kind,
        quantity,
        provenance,
        expectedSpendPence: expectedPence,
        actualSpendPence: actualPence,
        comparisonInputs: {
          streetPricePence: published?.streetPricePence ?? expectedPence,
          streetPriceBasis: published?.streetPriceBasis ?? null,
          alternativePackPricePence:
            published?.alternativePackPricePence ?? null,
          equivalentUnits: published?.equivalentUnits ?? null,
          equivalentUnitPricePence:
            comparison?.equivalentUnitPricePence ?? null,
          comparisonType: published?.comparisonType ?? null,
          benefitBasis: benefitBasis(),
        },
        benefitBasis: benefitBasis(),
        comparableQuantityConfirmed: comparableConfirmed,
        equivalentUnits: published?.equivalentUnits ?? null,
        eventDate,
      };

      const reductions: AllocationReduction[] = needsAllocationReduction
        ? allocations.map((allocation) => ({
            allocationId: allocation.id,
            amountPence:
              parseGbpToPence(reductionByAllocation[allocation.id] ?? "") ?? -1,
          }))
        : [];

      const result = existingEvent
        ? await dataAccess.recording.updateEvent(
            userId,
            existingEvent.id,
            payload,
            reductions,
          )
        : await dataAccess.recording.recordEvent(userId, {
            ...payload,
            submissionKey,
            confirmRepeat,
          });

      if (!result.ok) {
        if (result.message.includes("already recorded this item")) {
          setRepeatNeeded(true);
        }
        if (result.message.includes("Choose which pot allocations to reduce")) {
          setNeedsAllocationReduction(true);
        }
        setError(result.message);
        return;
      }

      setNeedsAllocationReduction(false);

      setRepeatNeeded(false);
      setSavedAmount(result.data.confirmedAmountPence);
      setMessage(reinforcementAfterRecording(result.data.confirmedAmountPence));
    } catch (caught) {
      setError(
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Your recorded amount could not be saved. Check your connection and try again.",
      );
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>
        {existingEvent ? "Update recorded amount" : "Record an unspent amount"}
      </Text>
      <Text style={styles.body}>{item.label}</Text>
      <Text style={styles.body}>
        Recording does not move money. Unspent does not hold funds.
      </Text>
      {loading ? <Text style={styles.body}>Preparing this recording…</Text> : null}
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setKind("avoided_purchase");
            setActualInput("0.00");
          }}
          style={styles.choice}
        >
          <Text style={styles.choiceLabel}>
            {kind === "avoided_purchase" ? "Selected: " : ""}Avoided purchase
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setKind("lower_cost_alternative");
            if (
              comparison?.equivalentUnitPricePence !== null &&
              comparison?.equivalentUnitPricePence !== undefined
            ) {
              setActualInput(penceToInput(comparison.equivalentUnitPricePence));
            }
          }}
          style={styles.choice}
        >
          <Text style={styles.choiceLabel}>
            {kind === "lower_cost_alternative" ? "Selected: " : ""}
            Lower-cost alternative
          </Text>
        </Pressable>
      </View>
      <AuthField
        keyboardType="decimal-pad"
        label="Quantity"
        onChangeText={setQuantityInput}
        value={quantityInput}
      />
      <AuthField
        keyboardType="decimal-pad"
        label="Expected spend in pounds"
        onChangeText={setExpectedInput}
        value={expectedInput}
      />
      {kind === "lower_cost_alternative" ? (
        <AuthField
          keyboardType="decimal-pad"
          label="Actual spend in pounds"
          onChangeText={setActualInput}
          value={actualInput}
        />
      ) : (
        <Text style={styles.body}>Actual spend · £0.00</Text>
      )}
      <AuthField
        label="Event date"
        onChangeText={setEventDate}
        value={eventDate}
      />
      {needsComparableQuantity ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setComparableConfirmed((current) => !current);
          }}
          style={styles.choice}
        >
          <Text style={styles.choiceLabel}>
            {comparableConfirmed ? "Confirmed: " : ""}
            This quantity is a comparable purchase or use
          </Text>
        </Pressable>
      ) : null}
      {calculated?.ok ? (
        <Text style={styles.body}>
          Unspent amount · {formatPenceAsGbp(calculated.data)}
        </Text>
      ) : calculated && !calculated.ok && calculated.message !== error ? (
        <Text style={styles.body}>{calculated.message}</Text>
      ) : null}
      {message ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {message}
        </Text>
      ) : null}
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {error}
        </Text>
      ) : null}
      {needsAllocationReduction
        ? allocations.map((allocation) => (
            <AuthField
              key={allocation.id}
              keyboardType="decimal-pad"
              label="Reduced allocation in pounds"
              onChangeText={(value) => {
                setReductionByAllocation((current) => ({
                  ...current,
                  [allocation.id]: value,
                }));
              }}
              value={reductionByAllocation[allocation.id] ?? ""}
            />
          ))
        : null}
      <PrimaryButton
        label={
          needsAllocationReduction
            ? "Save changes and reduce allocations"
            : existingEvent
              ? "Save changes"
              : "Record amount"
        }
        onPress={() => {
          void save(false);
        }}
      />
      {repeatNeeded ? (
        <View style={styles.spacer}>
          <PrimaryButton
            label="Record it again"
            onPress={() => {
              void save(true);
            }}
          />
        </View>
      ) : null}
      {savedAmount !== null ? (
        <View style={styles.spacer}>
          <PrimaryButton label="Done" onPress={onSaved} />
        </View>
      ) : null}
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.link}>
        <Text style={styles.linkLabel}>Back</Text>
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
    marginBottom: 8,
  },
  choice: {
    justifyContent: "center",
    marginBottom: 12,
    minHeight: 44,
  },
  choiceLabel: {
    color: brandTokens.dark,
    fontSize: 16,
    fontWeight: "600",
  },
  spacer: {
    marginTop: 12,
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
