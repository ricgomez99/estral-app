import { StyleSheet, Text, View } from "react-native";

interface IProps {
  step: number;
  totalSteps: number;
}

const ACTIVE = "#2563eb";
const INACTIVE = "#E7E7E7";
const SIZE = 32;

export default function StepIndicator({ step, totalSteps }: IProps) {
  const current = Math.min(Math.max(step, 1), totalSteps);

  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`Step ${current} of ${totalSteps}`}
      accessibilityValue={{ min: 1, max: totalSteps, now: current }}>
      {Array.from({ length: totalSteps }, (_, index) => {
        const number = index + 1;
        const reached = number <= current;
        const isLast = number === totalSteps;

        return (
          <View key={number} style={[styles.item, !isLast && styles.itemGrow]}>
            <View style={[styles.circle, reached && styles.circleActive]}>
              <Text style={[styles.number, reached && styles.numberActive]}>
                {number}
              </Text>
            </View>

            {!isLast && (
              <View
                style={[styles.line, number < current && styles.lineActive]}
              />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
  },
  item: { flexDirection: "row", alignItems: "center" },
  itemGrow: { flex: 1 }, // todos menos el último reparten el espacio con sus líneas
  circle: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 2,
    borderColor: INACTIVE,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  circleActive: { borderColor: ACTIVE, backgroundColor: ACTIVE },
  number: { color: "#9CA3AF", fontWeight: "700", fontSize: 14 },
  numberActive: { color: "#fff" },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: INACTIVE,
    marginHorizontal: 8,
  },
  lineActive: { backgroundColor: ACTIVE },
});
