import { StatusBar } from "expo-status-bar";
import { brandTokens } from "@unspent/ui";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>Unspent</Text>
      <Text style={styles.title}>Didn&apos;t spend it, See it, Save it.</Text>
      <Text style={styles.body}>
        Project setup is in place. Feature development starts after the product
        requirements are approved.
      </Text>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: brandTokens.light,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  kicker: {
    color: brandTokens.dark,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  title: {
    color: brandTokens.dark,
    fontSize: 28,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
  },
  body: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    maxWidth: 320,
  },
});
