"use client";

import { useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameStore } from "@/store/useGameStore";

const MAX_DELTA = 0.05;

const GameController = () => {
  const tick = useGameStore((state) => state.tick);
  const flap = useGameStore((state) => state.flap);

  useFrame((_, delta) => {
    tick(Math.min(delta, MAX_DELTA));
  });

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.code === "Space" || event.code === "ArrowUp") {
        event.preventDefault();
        flap();
      }
    };

    const handlePointer = (event: PointerEvent) => {
      event.preventDefault();
      flap();
    };

    const handleTouch = (event: TouchEvent) => {
      event.preventDefault();
      flap();
    };

    window.addEventListener("keydown", handleKey, { passive: false });
    window.addEventListener("pointerdown", handlePointer, { passive: false });
    window.addEventListener("touchstart", handleTouch, { passive: false });

    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("pointerdown", handlePointer);
      window.removeEventListener("touchstart", handleTouch);
    };
  }, [flap]);

  return null;
};

export default GameController;
