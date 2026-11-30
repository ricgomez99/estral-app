import { OptionType } from "@/types/picker-types";
import { useCallback, useMemo, useState, useDeferredValue } from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import filter from "lodash/filter";
import { FlatList, TextInput } from "react-native-gesture-handler";

interface IProps {
  options: OptionType[];
  label: string;
  value: string[];
  onChange: (selectedValues: string[]) => void;
}

export default function MultiSelect({
  options,
  label,
  value,
  onChange,
}: IProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedOption, setSelectedOption] = useState(value || []);
  const deferredValue = useDeferredValue(search);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSearchChange = useCallback((text: string) => {
    setSearch(text);
  }, []);

  const handleOptionSelect = useCallback(
    (optionValue: string) => {
      let updatedOptions = [];

      if (!selectedOption.includes(optionValue)) {
        updatedOptions = [...selectedOption, optionValue];
      } else {
        updatedOptions = selectedOption.filter((item) => item !== optionValue);
      }

      setSelectedOption(updatedOptions);
      onChange(updatedOptions);
    },
    [onChange, selectedOption],
  );

  const filteredOptions = useMemo(() => {
    if (!options) return [];

    const cleanedValue = deferredValue.trim().toLowerCase();

    if (!cleanedValue) return options;

    return filter(options, (option: OptionType) =>
      option.label.includes(cleanedValue),
    );
  }, [deferredValue, options]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.selectContainer} onPress={toggleDropdown}>
        <Text style={styles.selectedValues}>
          {selectedOption.length > 0
            ? selectedOption.join(", ")
            : "Select options"}
        </Text>
      </Pressable>

      {isOpen && (
        <View style={styles.dropdown}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            value={search}
            onChangeText={handleSearchChange}
          />
          <FlatList
            data={filteredOptions}
            keyExtractor={(item) => String(item.value)}
            renderItem={({ item }) => (
              <Pressable
                style={styles.option}
                onPress={() => handleOptionSelect(String(item.value))}>
                <Text
                  style={[
                    styles.optionText,
                    selectedOption.includes(String(item.value)) &&
                      styles.selectedOption,
                  ]}>
                  {item.label}
                </Text>
              </Pressable>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 10,
    width: 328,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#333",
  },
  selectContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    backgroundColor: "#fff",
  },
  selectedValues: {
    fontSize: 14,
    color: "#555",
  },
  dropdown: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    backgroundColor: "#fff",
    maxHeight: 200,
  },
  searchInput: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  option: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  optionText: {
    fontSize: 14,
    color: "#333",
  },
  selectedOption: {
    fontWeight: "bold",
    color: "#007bff",
  },
});
