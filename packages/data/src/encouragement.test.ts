import {
  listUnspendingExamples,
  reinforcementAfterRecording,
} from "./encouragement";

describe("encouragement helpers", () => {
  it("provides one labelled example for each of the nine catalogue categories", () => {
    const examples = listUnspendingExamples();

    expect(examples).toHaveLength(9);
    expect(examples.map((item) => item.categoryKey)).toEqual([
      "coffee-or-drinks-on-the-go",
      "snacks-and-treats",
      "lunch-on-the-go",
      "takeaways-or-meals-out",
      "social-drinks",
      "travel-or-taxis",
      "shopping",
      "entertainment",
      "subscriptions",
    ]);
    expect(examples.every((item) => item.example.length > 0)).toBe(true);
  });

  it("reinforces a recording without claiming that money has moved", () => {
    expect(reinforcementAfterRecording(320)).toBe(
      "£3.20 recorded. Nice work! This is not money held by Unspent.",
    );
  });
});
