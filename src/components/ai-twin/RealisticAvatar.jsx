
import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function RealisticAvatar({ motion }) {
  const { scene } = useGLTF("/models/avatar.glb");

  const rig = useMemo(() => {
    let head = null;
    const morphMeshes = [];

    scene.traverse((object) => {
      if (object.isBone && /head/i.test(object.name)) {
        head = object;
      }

      if (object.isMesh && object.morphTargetDictionary) {
        morphMeshes.push(object);
      }
    });

    return { head, morphMeshes };
  }, [scene]);

  useEffect(() => {
    return () => {
      // The GLTF loader manages cached model resources.
    };
  }, []);

  useFrame((state, delta) => {
    const smooth = 1 - Math.exp(-delta * 5);

    if (rig.head) {
      const targetX = THREE.MathUtils.clamp(
        motion.headY * 0.45,
        -0.35,
        0.35
      );

      const targetY = THREE.MathUtils.clamp(
        motion.headX * 0.55,
        -0.45,
        0.45
      );

      rig.head.rotation.x = THREE.MathUtils.lerp(
        rig.head.rotation.x,
        targetX,
        smooth
      );

      rig.head.rotation.y = THREE.MathUtils.lerp(
        rig.head.rotation.y,
        targetY,
        smooth
      );
    }

    rig.morphMeshes.forEach((mesh) => {
      const dictionary = mesh.morphTargetDictionary;
      const influences = mesh.morphTargetInfluences;

      if (!dictionary || !influences) return;

      const smileIndex =
        dictionary.mouthSmileLeft ?? dictionary.mouthSmile;

      const smileRightIndex = dictionary.mouthSmileRight;

      if (smileIndex !== undefined) {
        influences[smileIndex] = THREE.MathUtils.lerp(
          influences[smileIndex],
          motion.smile,
          smooth
        );
      }

      if (smileRightIndex !== undefined) {
        influences[smileRightIndex] = THREE.MathUtils.lerp(
          influences[smileRightIndex],
          motion.smile,
          smooth
        );
      }

      const blinkLeft = dictionary.eyeBlinkLeft;
      const blinkRight = dictionary.eyeBlinkRight;

      if (blinkLeft !== undefined) {
        influences[blinkLeft] = THREE.MathUtils.lerp(
          influences[blinkLeft],
          motion.blink,
          smooth
        );
      }

      if (blinkRight !== undefined) {
        influences[blinkRight] = THREE.MathUtils.lerp(
          influences[blinkRight],
          motion.blink,
          smooth
        );
      }
    });
  });

  return (
    <primitive
      object={scene}
      position={[0, -1.5, 0]}
      scale={1.5}
    />
  );
}

useGLTF.preload("/models/avatar.glb");
