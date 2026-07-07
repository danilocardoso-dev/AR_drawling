import React, { useState } from "react";
import { StyleSheet, View, TouchableOpacity, Text, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PickImageScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [pickedUri, setPickedUri] = useState<string | null>(null);
  const [pickedAspectRatio, setPickedAspectRatio] = useState(1);

  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled) {
      const asset = result.assets[0];
      setPickedUri(asset.uri);
      setPickedAspectRatio(asset.width / asset.height);
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled) {
      const asset = result.assets[0];
      setPickedUri(asset.uri);
      setPickedAspectRatio(asset.width / asset.height);
    }
  };

  const confirmImage = () => {
    if (!pickedUri) return;
    // "/ar" isn't in the typed-routes declaration until `expo start`
    // regenerates it (file-watcher only, doesn't run during a one-off
    // typecheck) — safe to cast here, the route exists at runtime.
    router.push({
      pathname: "/ar",
      params: { imageUri: pickedUri, imageAspectRatio: pickedAspectRatio },
    } as never);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 24 }]}>
      <Text style={styles.title}>Imagem de referência</Text>
      <Text style={styles.subtitle}>
        Escolha a imagem que vai servir de guia pro seu desenho.
      </Text>

      <View style={styles.preview}>
        {pickedUri ? (
          <Image source={{ uri: pickedUri }} style={styles.previewImage} />
        ) : (
          <Ionicons name="image-outline" size={64} color="#999" />
        )}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={pickFromGallery}
          activeOpacity={0.7}
        >
          <Ionicons name="images" size={22} color="#fff" />
          <Text style={styles.actionButtonText}>Galeria</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={takePhoto}
          activeOpacity={0.7}
        >
          <Ionicons name="camera" size={22} color="#fff" />
          <Text style={styles.actionButtonText}>Câmera</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[
          styles.confirmButton,
          !pickedUri && styles.confirmButtonDisabled,
          { marginBottom: insets.bottom + 24 },
        ]}
        onPress={confirmImage}
        disabled={!pickedUri}
        activeOpacity={0.7}
      >
        <Text style={styles.confirmButtonText}>Usar essa imagem</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingHorizontal: 24,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
  },
  subtitle: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 24,
  },
  preview: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#2a2a2a",
    paddingVertical: 14,
    borderRadius: 12,
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  confirmButton: {
    backgroundColor: "#ffffff",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 24,
  },
  confirmButtonDisabled: {
    opacity: 0.4,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: "700",
  },
});
