import React, { useRef, useState } from "react";
import { StyleSheet, View, TouchableOpacity, Text } from "react-native";
import { ViroARSceneNavigator } from "@reactvision/react-viro";
import Slider from "@react-native-community/slider";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ReferenceAnchorScene from "@/components/ar-scenes/ReferenceAnchorScene";
import { useSettings } from "@/contexts/SettingsContext";

export default function ARScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { imageUri, imageAspectRatio } = useLocalSearchParams<{
    imageUri: string;
    imageAspectRatio: string;
  }>();
  const { occlusionEnabled, setOcclusionSupported, setOcclusionEnabled } =
    useSettings();

  const [opacity, setOpacity] = useState(0.6);
  const [locked, setLocked] = useState(false);
  const [anchored, setAnchored] = useState(false);
  const resetRef = useRef<(() => void) | null>(null);

  const handleNavigatorRef = (
    navigator: InstanceType<typeof ViroARSceneNavigator> | null,
  ) => {
    if (navigator?.arSceneNavigator?.isDepthOcclusionSupported) {
      navigator.arSceneNavigator.isDepthOcclusionSupported().then((result) => {
        setOcclusionSupported(result.supported);
        if (!result.supported) {
          setOcclusionEnabled(false);
        }
      });
    }
  };

  const handleReset = () => {
    setAnchored(false);
    setLocked(false);
    resetRef.current?.();
  };

  return (
    <View style={styles.container}>
      <ViroARSceneNavigator
        ref={handleNavigatorRef}
        initialScene={{ scene: ReferenceAnchorScene }}
        viroAppProps={{
          imageUri,
          imageAspectRatio: Number(imageAspectRatio) || 1,
          opacity,
          locked,
          onAnchored: () => setAnchored(true),
          resetRef,
        }}
        style={styles.arNavigator}
        occlusionMode={occlusionEnabled ? "depthBased" : "disabled"}
        autofocus={true}
      />

      <View style={[styles.statusBadge, { top: insets.top + 16 }]}>
        <Text style={styles.statusText}>
          {anchored
            ? locked
              ? "Imagem travada"
              : "Arraste, belisque ou gire pra ajustar"
            : "Toque numa superfície para fixar"}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.iconButton, { top: insets.top + 16, right: 16 }]}
        onPress={() => router.replace("/")}
        activeOpacity={0.7}
      >
        <Ionicons name="image" size={24} color="#000" />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.iconButton, { top: insets.top + 16, right: 80 }]}
        onPress={() => router.push("/settings")}
        activeOpacity={0.7}
      >
        <Ionicons name="settings" size={24} color="#000" />
      </TouchableOpacity>

      {anchored && (
        <View style={[styles.controls, { bottom: insets.bottom + 24 }]}>
          <View style={styles.opacityRow}>
            <Ionicons name="contrast" size={20} color="#fff" />
            <Slider
              style={styles.slider}
              minimumValue={0.1}
              maximumValue={1}
              value={opacity}
              onValueChange={setOpacity}
              minimumTrackTintColor="#ffffff"
              maximumTrackTintColor="#888888"
            />
          </View>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() => setLocked((prev) => !prev)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={locked ? "lock-closed" : "lock-open"}
                size={20}
                color="#000"
              />
              <Text style={styles.controlButtonText}>
                {locked ? "Travada" : "Travar"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={handleReset}
              activeOpacity={0.7}
            >
              <Ionicons name="refresh" size={20} color="#000" />
              <Text style={styles.controlButtonText}>Resetar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  arNavigator: {
    flex: 1,
  },
  statusBadge: {
    position: "absolute",
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  statusText: {
    color: "#fff",
    fontSize: 13,
  },
  iconButton: {
    position: "absolute",
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },
  controls: {
    position: "absolute",
    left: 16,
    right: 16,
    backgroundColor: "rgba(0,0,0,0.55)",
    borderRadius: 16,
    padding: 16,
  },
  opacityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  slider: {
    flex: 1,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginTop: 12,
  },
  controlButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#ffffff",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  controlButtonText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
