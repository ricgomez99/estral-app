import { OptionType } from "@/types/picker-types";
import {
  useCallback,
  useMemo,
  useState,
  useDeferredValue,
  useRef,
} from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import filter from "lodash/filter";
import Dialog from "../Dialog";
import {
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetTextInput,
} from "@gorhom/bottom-sheet";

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
  const [search, setSearch] = useState("");
  const selectedOption = value;
  const deferredValue = useDeferredValue(search);

  const sheetRef = useRef<BottomSheetModal>(null);
  const handleCloseSheet = () => sheetRef.current?.close();

  const toggleDropdown = () => {
    sheetRef.current?.present();
    setSearch("");
  };

  const handleSearchChange = useCallback((text: string) => {
    setSearch(text);
  }, []);

  const handleOptionSelect = useCallback(
    (optionValue: string) => {
      const exists = selectedOption.includes(optionValue);
      const updatedOptions = exists
        ? selectedOption.filter((item) => item !== optionValue)
        : [...selectedOption, optionValue];

      onChange(updatedOptions);
    },
    [onChange, selectedOption],
  );

  const filteredOptions = useMemo(() => {
    if (!options.length) return [];

    const cleanedValue = deferredValue.trim().toLowerCase();

    if (!cleanedValue) return options;

    return filter(options, (option: OptionType) =>
      option.label.toLowerCase().includes(cleanedValue),
    );
  }, [deferredValue, options]);

  const selectedLabels = useMemo(() => {
    if (!selectedOption.length) return "Select options";
    const map = new Map(options.map((opt) => [String(opt.value), opt.label]));
    return selectedOption.map((v) => map.get(v) ?? v).join(", ");
  }, [options, selectedOption]);

  const renderItem = useCallback(
    ({ item }: { item: OptionType }) => {
      const optionVal = String(item.value);
      const isSelected = selectedOption.includes(optionVal);

      return (
        <Pressable
          style={styles.option}
          onPress={() => handleOptionSelect(String(item.value))}>
          <Text
            style={[styles.optionText, isSelected && styles.selectedOption]}>
            {item.label}
          </Text>
        </Pressable>
      );
    },
    [handleOptionSelect, selectedOption],
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.selectContainer} onPress={toggleDropdown}>
        <Text style={styles.selectedValues}>{selectedLabels}</Text>
      </Pressable>

      <Dialog ref={sheetRef} onClose={handleCloseSheet}>
        <BottomSheetTextInput
          style={styles.searchInput}
          placeholder="Search..."
          value={search}
          onChangeText={handleSearchChange}
          autoCorrect={false}
        />
        <BottomSheetFlatList
          data={filteredOptions}
          keyExtractor={(i) => String(i.value)}
          renderItem={renderItem}
        />
      </Dialog>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "500",
    color: "#1e1e1e",
  },
  selectContainer: {
    borderWidth: 1,
    borderColor: "#e1e1e1",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: "#f9f9f9",
  },
  selectedValues: {
    fontSize: 14,
    color: "#1e1e1e",
  },
  dropdown: {
    marginTop: 5,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  searchInput: {
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: "#eee9e8ea",
    borderRadius: 8,
    marginHorizontal: 8,
    marginTop: 8,
    marginBottom: 10,
    fontSize: 15,
  },
  option: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  optionText: {
    fontSize: 14,
    color: "#1f1f1f",
    fontWeight: "500",
  },
  selectedOption: {
    fontWeight: "600",
    color: "#007bff",
  },
});
