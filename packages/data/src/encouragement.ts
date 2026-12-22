import { formatPenceAsGbp } from "./cataloguePricing";

export type UnspendingExample = {
  categoryKey: string;
  categoryLabel: string;
  example: string;
};

export const UNSPENDING_EXAMPLES: UnspendingExample[] = [
  {
    categoryKey: "coffee-or-drinks-on-the-go",
    categoryLabel: "Coffee or drinks on the go",
    example: "Make a drink at home instead of buying one on the go.",
  },
  {
    categoryKey: "snacks-and-treats",
    categoryLabel: "Snacks and treats",
    example: "Choose a smaller snack, or skip a discretionary treat.",
  },
  {
    categoryKey: "lunch-on-the-go",
    categoryLabel: "Lunch on the go",
    example: "Take lunch from home instead of buying it on the go.",
  },
  {
    categoryKey: "takeaways-or-meals-out",
    categoryLabel: "Takeaways or meals out",
    example: "Cook a meal instead of ordering a takeaway.",
  },
  {
    categoryKey: "social-drinks",
    categoryLabel: "Social drinks",
    example: "Choose a lower-cost drink, or have a drink at home.",
  },
  {
    categoryKey: "travel-or-taxis",
    categoryLabel: "Travel or taxis",
    example:
      "Walk, cycle or take a bus instead of a taxi where that is safe and practical.",
  },
  {
    categoryKey: "shopping",
    categoryLabel: "Shopping",
    example: "Wait before a discretionary purchase.",
  },
  {
    categoryKey: "entertainment",
    categoryLabel: "Entertainment",
    example: "Choose a lower-cost leisure option.",
  },
  {
    categoryKey: "subscriptions",
    categoryLabel: "Subscriptions",
    example: "Review a subscription before it renews.",
  },
];

export function listUnspendingExamples(): UnspendingExample[] {
  return UNSPENDING_EXAMPLES;
}

export function reinforcementAfterRecording(amountPence: number): string {
  return `${formatPenceAsGbp(amountPence)} recorded. Nice work! This is not money held by Unspent.`;
}
