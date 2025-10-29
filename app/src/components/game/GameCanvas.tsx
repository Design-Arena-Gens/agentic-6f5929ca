"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Stars } from "@react-three/drei";
import GameController from "./GameController";
import Bird from "./Bird";
import Pipes from "./Pipes";
import Ground from "./Ground";
import Skyline from "./Skyline";

type GameCanvasProps = {
  className?: string;
};

const GameCanvas = ({ className }: GameCanvasProps) => {
  return (
    <Canvas
      className={className}
      shadows
      camera={{
        position: [6, 2.4, 8],
        fov: 44,
        near: 0.1,
        far: 120,
      }}
    >
      <color attach="background" args={["#020617"]} />
      <fog attach="fog" args={["#020617", 18, 38]} />
      <ambientLight intensity={0.55} />
      <directionalLight
        intensity={0.9}
        position={[12, 14, 6]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0003}
      />
      <hemisphereLight args={["#22d3ee", "#0f172a", 0.35]} />
      <GameController />
      <Suspense fallback={null}>
        <Skyline />
      </Suspense>
      <Ground />
      <Pipes />
      <Bird />
      <Stars radius={100} depth={60} count={2000} factor={4} saturation={0.1} fade />
    </Canvas>
  );
};

export default GameCanvas;
