"use client";

import { GROUND_LEVEL } from "@/store/useGameStore";

const Ground = () => {
  return (
    <group>
      <mesh
        position={[0, GROUND_LEVEL, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[80, 40]} />
        <meshStandardMaterial color="#0f172a" roughness={0.8} metalness={0.05} />
      </mesh>
      <gridHelper
        args={[80, 40, "#38bdf8", "#1d4ed8"]}
        position={[0, GROUND_LEVEL + 0.01, 0]}
        rotation={[0, 0, 0]}
      />
    </group>
  );
};

export default Ground;
