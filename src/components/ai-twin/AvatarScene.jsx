
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  OrbitControls,
} from "@react-three/drei";
import RealisticAvatar from "./RealisticAvatar";

export default function AvatarScene({ motion }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[3, 5, 4]}
        intensity={2}
      />

      <spotLight
        position={[-3, 3, 2]}
        intensity={1.5}
        color="#65D9FF"
      />

      <Environment preset="studio" />

      <RealisticAvatar motion={motion} />

      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.35}
        blur={2}
        scale={5}
      />

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={6}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}
