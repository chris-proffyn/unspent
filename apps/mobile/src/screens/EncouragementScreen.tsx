import { listUnspendingExamples } from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { BrandHeader } from "../components/BrandHeader";

type EncouragementScreenProps = {
  onBack: () => void;
};

export function EncouragementScreen({ onBack }: EncouragementScreenProps) {
  const examples = listUnspendingExamples();

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <BrandHeader />
      <Text style={styles.title}>Everyday examples</Text>
      <Text style={styles.body}>
        These are examples, not advice to skip essential spending. They do not
        record an unspent amount and they do not mean money has moved.
      </Text>
      {examples.map((item) => (
        <View key={item.categoryKey} style={styles.card}>
          <Text style={styles.cardTitle}>{item.categoryLabel}</Text>
          <Text style={styles.body}>Example · {item.example}</Text>
        </View>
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
