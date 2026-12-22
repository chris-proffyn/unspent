import { brandTokens } from "@unspent/ui";
import { Pressable, StyleSheet, Text, View } from "react-native";

type CheckRowProps = {
  checked: boolean;
  label: string;
  onToggle: () => void;
};

export function CheckRow({ checked, label, onToggle }: CheckRowProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={onToggle}
      style={styles.row}
    >
      <View style={[styles.box, checked ? styles.boxChecked : null]}>
        {checked ? <Text style={styles.tick}>✓</Text> : null}
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 12,
    minHeight: 44,
  },
  box: {
    alignItems: "center",
    borderColor: brandTokens.dark,
    borderRadius: 4,
    borderWidth: 1,
    height: 24,
    justifyContent: "center",
    marginRight: 12,
    width: 24,
  },
  boxChecked: {
    backgroundColor: brandTokens.primary,
    borderColor: brandTokens.primary,
  },
  tick: {
    color: brandTokens.white,
    fontSize: 16,
    fontWeight: "700",
  },
  label: {
    color: brandTokens.dark,
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
});
