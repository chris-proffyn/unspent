import { brandTokens } from "@unspent/ui";
import { StyleSheet, Text, View } from "react-native";

const CATEGORY_MARKS: Record<string, string> = {
  "coffee-or-drinks-on-the-go": "Cf",
  "snacks-and-treats": "Sn",
  "lunch-on-the-go": "Lu",
  "takeaways-or-meals-out": "Ml",
  "social-drinks": "Dr",
  "travel-or-taxis": "Tr",
  shopping: "Sh",
  entertainment: "En",
  subscriptions: "Su",
  custom: "Cu",
};

type CategoryIconProps = {
  categoryKey: string;
  label: string;
};

export function CategoryIcon({ categoryKey, label }: CategoryIconProps) {
  return (
    <View
      accessibilityLabel={`${label} category icon`}
      style={styles.icon}
    >
      <Text style={styles.mark}>{CATEGORY_MARKS[categoryKey] ?? "Un"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  icon: {
    alignItems: "center",
    backgroundColor: brandTokens.secondary,
    borderRadius: 8,
    height: 56,
    justifyContent: "center",
    width: 56,
  },
  mark: {
    color: brandTokens.dark,
    fontSize: 16,
    fontWeight: "700",
  },
});
