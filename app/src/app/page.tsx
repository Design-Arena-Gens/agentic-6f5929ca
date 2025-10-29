"use client";

import GameCanvas from "@/components/game/GameCanvas";
import { useGameStore } from "@/store/useGameStore";
import styles from "./page.module.css";

export default function Home() {
  const score = useGameStore((state) => state.score);
  const best = useGameStore((state) => state.best);
  const started = useGameStore((state) => state.started);
  const gameOver = useGameStore((state) => state.gameOver);

  const statusLabel = (() => {
    if (gameOver) return "Game Over";
    if (!started) return "Tap or press space to start";
    return null;
  })();

  return (
    <div className={styles.container}>
      <GameCanvas className={styles.canvas} />
      <div className={styles.overlay}>
        <div className={styles.hud}>
          <div className={styles.score}>{score}</div>
          <div className={styles.best}>BEST {best}</div>
        </div>

        {!started ? (
          <div className={styles.instructions}>
            <strong>Welcome to Neon Flight.</strong> Thread your luminous bird
            through the hovering gates. Tap, click, or press space to flap and
            steer upward. Gravity will do the rest.
          </div>
        ) : null}

        {gameOver ? (
          <div className={styles.instructions}>
            You clipped a gate. Tap, click, or press space to launch again and
            chase a higher score.
          </div>
        ) : null}

        {statusLabel ? <div className={styles.status}>{statusLabel}</div> : null}

        <div className={styles.footer}>SPACE • CLICK • TAP TO FLAP</div>
      </div>
    </div>
  );
}
