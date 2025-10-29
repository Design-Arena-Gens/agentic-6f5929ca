"use client";

import { useMemo } from "react";
import { useGameStore, PIPE_WIDTH } from "@/store/useGameStore";

const PIPE_LENGTH = 14;
const PIPE_DEPTH = 2.5;

const Pipes = () => {
  const pipes = useGameStore((state) => state.pipes);

  const materialProps = useMemo(
    () => ({
      color: "#38bdf8",
      emissive: "#22d3ee",
      emissiveIntensity: 0.35,
      roughness: 0.2,
      metalness: 0.6,
    }),
    [],
  );

  return (
    <group>
      {pipes.map((pipe) => {
        const topCenterY = pipe.gapY + pipe.gapHeight * 0.5 + PIPE_LENGTH * 0.5;
        const bottomCenterY = pipe.gapY - pipe.gapHeight * 0.5 - PIPE_LENGTH * 0.5;

        return (
          <group key={pipe.id} position={[pipe.x, 0, 0]}>
            <mesh
              position={[0, topCenterY, 0]}
              castShadow
              receiveShadow
              scale={[PIPE_WIDTH, PIPE_LENGTH, PIPE_DEPTH]}
            >
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh
              position={[0, bottomCenterY, 0]}
              castShadow
              receiveShadow
              scale={[PIPE_WIDTH, PIPE_LENGTH, PIPE_DEPTH]}
            >
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial {...materialProps} />
            </mesh>
            <mesh position={[0, pipe.gapY + pipe.gapHeight * 0.5, -PIPE_DEPTH * 0.55]}>
              <torusGeometry args={[PIPE_WIDTH * 0.55, 0.05, 8, 32]} />
              <meshStandardMaterial
                color="#f472b6"
                emissive="#fb7185"
                emissiveIntensity={0.4}
                roughness={0.1}
              />
            </mesh>
            <mesh position={[0, pipe.gapY - pipe.gapHeight * 0.5, PIPE_DEPTH * 0.55]}>
              <torusGeometry args={[PIPE_WIDTH * 0.55, 0.05, 8, 32]} />
              <meshStandardMaterial
                color="#f472b6"
                emissive="#fb7185"
                emissiveIntensity={0.4}
                roughness={0.1}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export default Pipes;
