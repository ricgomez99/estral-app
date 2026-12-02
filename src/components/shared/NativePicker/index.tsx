import { OptionType } from "@/types/picker-types";
import { Picker } from "@react-native-picker/picker";
import { View, Text, StyleSheet } from "react-native";

interface IProps {
  options: OptionType[];
  value: string | number;
  onChange: (value: string | number) => void;
  label?: string;
}

export default function NativePicker({
  onChange,
  options,
  value,
  label,
}: IProps) {
  const defaultValue = value ?? "None";

  return (
    <View style={styles.container}>
      {label && <Text style={styles.labelText}>{label}</Text>}
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={defaultValue}
          style={styles.picker}
          mode="dialog"
          itemStyle={styles.pickerItemIos}
          onValueChange={onChange}>
          {options &&
            options.map((option) => (
              <Picker.Item
                key={String(option.value)}
                label={option.label}
                value={option.value}
                color="#005A9C"
              />
            ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "flex-start",
    gap: 8,
  },

  pickerWrapper: {
    backgroundColor: "#f9f9f9",
    borderColor: "#e1e1e1",
    borderRadius: 8,
    borderWidth: 1,
    overflow: "hidden",
    justifyContent: "center",
    paddingHorizontal: 5,
  },

  picker: {
    width: "100%",
    color: "#005A9C",
    backgroundColor: "transparent",
  },

  pickerItemIos: {
    fontSize: 14,
    fontWeight: "600",
    color: "#005A9C",
  },

  labelText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1e1e1e",
  },
});
