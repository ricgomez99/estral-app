import { OptionType } from "@/types/picker-types";
import { Column, Picker, Text, Spacer } from "@expo/ui";
import { StyleSheet } from "react-native";

interface ISelectProps {
  options: OptionType[] | undefined;
  value: string | number;
  onChange: (value: string | number) => void;
  placeholder?: string;
}

export default function Select({
  options,
  value,
  onChange,
  placeholder,
}: ISelectProps) {
  const handleSelect = (itemValue: string | number) => {
    onChange(itemValue);
  };

  return (
    <Column alignment="start" spacing={8}>
      <Text textStyle={styles.label}>{placeholder}</Text>
      <Spacer flexible />
      <Picker
        appearance="menu"
        selectedValue={value}
        onValueChange={handleSelect}>
        {options &&
          options.map((option) => (
            <Picker.Item
              key={option.value}
              label={option.label}
              value={option.value}
            />
          ))}
      </Picker>
    </Column>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1e1e1e",
  },
});
