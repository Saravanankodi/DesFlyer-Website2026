import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";

function HumanAvatar() {
  const { scene } = useGLTF("/models/avatar.glb");

  return (
    <primitive
      object={scene}
      position={[0, -1.4, 0]}
      scale={1.7}
    />
  );
}

function LoadingAvatar() {
  return (
    <Html center>
      <div style={{ color: "#9ccaff" }}>Loading avatar…</div>
    </Html>
  );
}

export default function AvatarScene() {
  return (
    <div className="ai-avatar-scene">
      <Canvas camera={{ position: [0, 0.4, 4], fov: 35 }}>
        <color attach="background" args={["#080d16"]} />
        <ambientLight intensity={1.4} />
        <directionalLight position={[2, 4, 3]} intensity={2} />

        <Suspense fallback={<LoadingAvatar />}>
          <HumanAvatar />
          <Environment preset="city" />
          <ContactShadows
            position={[0, -1.4, 0]}
            opacity={0.35}
            scale={5}
            blur={2}
          />
        </Suspense>

        <OrbitControls
          enablePan={false}
          minDistance={2.5}
          maxDistance={6}
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/avatar.glb");