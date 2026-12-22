import { brandTokens } from "@unspent/ui";
import { Image, StyleSheet, Text, View } from "react-native";
import unspentMark from "../../../../packages/ui/assets/unspent-logo-assets/png/unspent_mark_jade_128.png";

export function BrandHeader() {
  return (
    <View style={styles.header}>
      <Image
        accessibilityLabel="Unspent"
        source={unspentMark}
        style={styles.mark}
      />
      <Text style={styles.wordmark}>unspent</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 16,
  },
  mark: {
    height: 32,
    marginRight: 8,
    width: 32,
  },
  wordmark: {
    color: brandTokens.dark,
    fontSize: 20,
    fontWeight: "700",
  },
});
