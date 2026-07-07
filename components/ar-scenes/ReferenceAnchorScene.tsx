import React, { useRef, useState } from "react";
import {
  ViroARScene,
  ViroARPlaneSelector,
  ViroImage,
  ViroAmbientLight,
  ViroTrackingStateConstants,
  ViroPinchStateTypes,
  ViroRotateStateTypes,
} from "@reactvision/react-viro";

interface ReferenceAnchorSceneProps {
  sceneNavigator?: {
    viroAppProps?: {
      imageUri?: string;
      imageAspectRatio?: number;
      opacity?: number;
      locked?: boolean;
      onAnchored?: () => void;
      resetRef?: { current: (() => void) | null };
    };
  };
}

const REFERENCE_IMAGE_WIDTH = 0.3;
const MIN_SCALE = 0.2;
const MAX_SCALE = 4;

const ReferenceAnchorScene = (props: ReferenceAnchorSceneProps = {}) => {
  const selectorRef = useRef<ViroARPlaneSelector>(null);
  const appProps = props.sceneNavigator?.viroAppProps ?? {};
  const opacity = appProps.opacity ?? 0.6;
  const locked = appProps.locked ?? false;
  const imageHeight = REFERENCE_IMAGE_WIDTH / (appProps.imageAspectRatio ?? 1);

  const [scale, setScale] = useState(1);
  const [spinDeg, setSpinDeg] = useState(0);
  const baseScaleRef = useRef(1);
  const baseSpinRef = useRef(0);

  if (appProps.resetRef) {
    appProps.resetRef.current = () => {
      selectorRef.current?.reset();
      baseScaleRef.current = 1;
      baseSpinRef.current = 0;
      setScale(1);
      setSpinDeg(0);
    };
  }

  const handlePinch = (
    pinchState: ViroPinchStateTypes,
    scaleFactor: number,
  ) => {
    if (locked) return;
    const next = Math.min(
      MAX_SCALE,
      Math.max(MIN_SCALE, baseScaleRef.current * scaleFactor),
    );
    setScale(next);
    if (pinchState === ViroPinchStateTypes.PINCH_END) {
      baseScaleRef.current = next;
    }
  };

  const handleRotate = (
    rotateState: ViroRotateStateTypes,
    rotationFactor: number,
  ) => {
    if (locked) return;
    const next = baseSpinRef.current + rotationFactor;
    setSpinDeg(next);
    if (rotateState === ViroRotateStateTypes.ROTATE_END) {
      baseSpinRef.current = next;
    }
  };

  return (
    <ViroARScene
      anchorDetectionTypes={["PlanesHorizontal", "PlanesVertical"]}
      onAnchorFound={(a) => selectorRef.current?.handleAnchorFound(a as any)}
      onAnchorUpdated={(a) =>
        selectorRef.current?.handleAnchorUpdated(a as any)
      }
      onAnchorRemoved={(a) =>
        a && selectorRef.current?.handleAnchorRemoved(a as any)
      }
      onTrackingUpdated={(state) => {
        if (state === ViroTrackingStateConstants.TRACKING_UNAVAILABLE) {
          console.log("AR tracking unavailable");
        }
      }}
    >
      <ViroAmbientLight color="#ffffff" intensity={250} />

      <ViroARPlaneSelector
        ref={selectorRef}
        alignment="Both"
        disableClickSelection={locked}
        onPlaneSelected={() => appProps.onAnchored?.()}
      >
        {/* Viro composes rotation as Rx*Ry*Rz, so [-90, 0, spinDeg]
            tilts flat onto the surface (X) and spins around the
            surface normal (Z) at once.
            dragType="FixedToPlane" + dragPlane consistently sent the
            image flying off (likely a ray/plane-intersection bug on
            this ARCore setup). "FixedDistance" has no plane math — it
            just keeps the object at a constant distance from the
            camera while it follows the finger.
            ignoreEventHandling (not the dragType prop) is what reliably
            disables interaction when locked. */}
        <ViroImage
          source={
            appProps.imageUri
              ? { uri: appProps.imageUri }
              : require("../../assets/images/react-logo.png")
          }
          position={[0, 0, 0]}
          rotation={[-90, 0, spinDeg]}
          scale={[scale, scale, scale]}
          width={REFERENCE_IMAGE_WIDTH}
          height={imageHeight}
          opacity={opacity}
          dragType="FixedDistance"
          ignoreEventHandling={locked}
          onDrag={() => {}}
          onPinch={handlePinch}
          onRotate={handleRotate}
        />
      </ViroARPlaneSelector>
    </ViroARScene>
  );
};

export default ReferenceAnchorScene;
