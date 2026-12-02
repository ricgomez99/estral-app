import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { View, StyleSheet, Text, Pressable } from "react-native";
import { Image, ImageSource } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import Toast from "react-native-toast-message";
import { useState, useCallback } from "react";
import { resolveAvatarUrl } from "@/helpers/images/getAvatarImage";
import { useMediaLibraryPermission } from "@/hooks/useMediaLibraryPermission";

interface IControllerProps<T extends FieldValues = FieldValues> {
  control: Control<T>;
  controllerName: Path<T>;
  labelText?: string;
  fallbackImage: ImageSource | string | number;
}

export default function FormImageController<T extends FieldValues>({
  control,
  controllerName,
  fallbackImage,
  labelText,
}: IControllerProps<T>) {
  const [hasPermissions, setPermissions] = useState<boolean | null>(null);
  const { ensurePermission } = useMediaLibraryPermission();

  const toDisplayUri = useCallback((value: unknown): string | null => {
    if (typeof value !== "string" || value === "") return null;
    if (value.startsWith("file://")) return value;

    return resolveAvatarUrl(value);
  }, []);

  const pickImage = useCallback(
    async (formOnChange: (uri: string) => void) => {
      const hasPermissions = await ensurePermission();

      if (!hasPermissions) {
        Toast.show({
          type: "info",
          text1: "Permissions are required to access gallery",
          position: "top",
        });
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled && result.assets?.length) {
        formOnChange(result.assets[0].uri);
      }
    },
    [ensurePermission],
  );

  return (
    <Controller
      control={control}
      name={controllerName}
      render={({ field: { onChange, value } }) => {
        const uri = toDisplayUri(value);
        return (
          <View style={styles.container}>
            {labelText && <Text style={styles.labelText}>{labelText}</Text>}
            <View style={styles.imageSelector}>
              <Image
                source={uri ? { uri } : fallbackImage}
                style={styles.previewImage}
                contentFit="cover"
                cachePolicy="memory-disk"
                transition={150}
              />

              <Pressable
                onPress={() => pickImage(onChange)}
                style={styles.button}>
                <Text style={styles.buttonText}>
                  {uri ? "Change Photo" : "Select Photo"}
                </Text>
              </Pressable>
            </View>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    justifyContent: "flex-start",
    gap: 20,
  },

  imageSelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  previewImage: {
    width: 60,
    height: 60,
    borderRadius: 40,
  },

  labelText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1e1e1e",
  },

  button: {
    backgroundColor: "#81b0ff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
