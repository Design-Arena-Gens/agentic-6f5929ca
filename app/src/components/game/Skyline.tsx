"use client";

import * as THREE from "three";
import { GROUND_LEVEL } from "@/store/useGameStore";

type Building = {
  position: [number, number, number];
  scale: [number, number, number];
  color: THREE.ColorRepresentation;
};

const BUILDING_COUNT = 48;
const COLORS = ["#1d4ed8", "#0ea5e9", "#6366f1", "#06b6d4", "#7c3aed"];

const seededRandom = (seed: number) => {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
};

const createSkyline = () => {
  const rand = seededRandom(42);
  return Array.from({ length: BUILDING_COUNT }, (_, index): Building => {
    const lane = index % 2 === 0 ? 11 : -11;
    const xOffset = (index - BUILDING_COUNT / 2) * 1.9;
    const height = 4 + rand() * 6;
    const width = 1 + rand() * 1.8;
    const depth = 1.2 + rand() * 2.2;
    const color = COLORS[index % COLORS.length];

    return {
      position: [xOffset, GROUND_LEVEL + height * 0.5, lane],
      scale: [width, height, depth],
      color,
    };
  });
};

const buildings = createSkyline();

const Skyline = () => {
  return (
    <group>
      {buildings.map((building, index) => (
        <mesh
          key={index}
          position={building.position}
          scale={building.scale}
          castShadow
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={building.color}
            emissive={building.color}
            emissiveIntensity={0.12}
            roughness={0.5}
            metalness={0.65}
          />
        </mesh>
      ))}
      <mesh
        position={[0, GROUND_LEVEL - 0.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <ringGeometry args={[18, 30, 64]} />
        <meshBasicMaterial
          color="#0ea5e9"
          side={THREE.DoubleSide}
          transparent
          opacity={0.05}
        />
      </mesh>
    </group>
  );
};

export default Skyline;
