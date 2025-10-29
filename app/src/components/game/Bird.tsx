"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BIRD_RADIUS, BIRD_X, useGameStore } from "@/store/useGameStore";

const Bird = () => {
  const birdGroup = useRef<THREE.Group>(null);
  const leftWing = useRef<THREE.Mesh>(null);
  const rightWing = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!birdGroup.current) {
      return;
    }

    const { birdY, birdVelocity, running } = useGameStore.getState();

    const nextY = THREE.MathUtils.lerp(
      birdGroup.current.position.y,
      birdY,
      1 - Math.pow(1 - 0.9, delta * 60),
    );

    birdGroup.current.position.set(BIRD_X, nextY, 0);

    const tilt = THREE.MathUtils.clamp(birdVelocity * 0.12, -0.9, 1.2);
    birdGroup.current.rotation.z = -tilt;
    birdGroup.current.rotation.x = tilt * 0.25;

    const wingSpeed = running ? 20 : 8;
    const wingAngle = Math.sin(state.clock.elapsedTime * wingSpeed) * 0.6;

    if (leftWing.current && rightWing.current) {
      leftWing.current.rotation.z = Math.PI / 3 + wingAngle * 0.4;
      rightWing.current.rotation.z = -Math.PI / 3 - wingAngle * 0.4;
    }
  });

  return (
    <group ref={birdGroup} position={[BIRD_X, 0, 0]} scale={1}>
      <mesh castShadow>
        <icosahedronGeometry args={[BIRD_RADIUS * 1.4, 0]} />
        <meshStandardMaterial
          color="#facc15"
          emissive="#fde047"
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[BIRD_RADIUS * 0.95, 0, 0]} castShadow>
        <coneGeometry args={[BIRD_RADIUS * 0.45, BIRD_RADIUS * 0.8, 12]} />
        <meshStandardMaterial color="#fb923c" roughness={0.3} />
      </mesh>
      <mesh position={[BIRD_RADIUS * 0.35, BIRD_RADIUS * 0.2, BIRD_RADIUS * 0.6]}>
        <sphereGeometry args={[BIRD_RADIUS * 0.25, 16, 16]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[BIRD_RADIUS * 0.35, BIRD_RADIUS * 0.2, -BIRD_RADIUS * 0.6]}>
        <sphereGeometry args={[BIRD_RADIUS * 0.25, 16, 16]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh ref={leftWing} position={[-BIRD_RADIUS * 0.2, 0, BIRD_RADIUS * 0.8]}>
        <boxGeometry args={[BIRD_RADIUS * 1.9, BIRD_RADIUS * 0.1, BIRD_RADIUS * 1.2]} />
        <meshStandardMaterial color="#f97316" emissive="#fb923c" emissiveIntensity={0.2} />
      </mesh>
      <mesh ref={rightWing} position={[-BIRD_RADIUS * 0.2, 0, -BIRD_RADIUS * 0.8]}>
        <boxGeometry args={[BIRD_RADIUS * 1.9, BIRD_RADIUS * 0.1, BIRD_RADIUS * 1.2]} />
        <meshStandardMaterial color="#f97316" emissive="#fb923c" emissiveIntensity={0.2} />
      </mesh>
      <pointLight
        position={[0, 0, 0]}
        intensity={1.4}
        distance={5}
        color="#fde047"
      />
    </group>
  );
};

export default Bird;
