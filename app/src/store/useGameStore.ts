import { create } from "zustand";

export const BIRD_X = -1.8;
export const BIRD_RADIUS = 0.24;
export const PIPE_WIDTH = 1.05;
export const PIPE_SPEED = 3.1;
export const PIPE_DESPAWN_X = -8;
export const PIPE_SPAWN_X = 8;
export const PIPE_INTERVAL = 1.85;
export const PIPE_GAP_MIN = 2.4;
export const PIPE_GAP_MAX = 3.1;
export const PIPE_CENTER_MIN = -0.6;
export const PIPE_CENTER_MAX = 1.8;
export const GROUND_LEVEL = -2.4;
export const CEILING_LEVEL = 3.6;
const GRAVITY = -9.8;
const FLAP_VELOCITY = 4.8;

type Pipe = {
  id: number;
  x: number;
  gapY: number;
  gapHeight: number;
  scored: boolean;
};

type GameState = {
  birdY: number;
  birdVelocity: number;
  pipes: Pipe[];
  score: number;
  best: number;
  running: boolean;
  started: boolean;
  gameOver: boolean;
  spawnTimer: number;
  nextPipeId: number;
  tick: (delta: number) => void;
  flap: () => void;
  reset: () => void;
};

const initialState = {
  birdY: 0,
  birdVelocity: 0,
  pipes: [] as Pipe[],
  score: 0,
  running: false,
  started: false,
  gameOver: false,
  spawnTimer: PIPE_INTERVAL * 0.6,
  nextPipeId: 1,
};

const randomBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min;

export const useGameStore = create<GameState>((set, get) => ({
  ...initialState,
  best: 0,
  tick: (delta: number) => {
    if (!get().running) {
      return;
    }

    set((state) => {
      if (!state.running) {
        return state;
      }

      let birdVelocity = state.birdVelocity + GRAVITY * delta;
      let birdY = state.birdY + birdVelocity * delta;
      let spawnTimer = state.spawnTimer + delta;
      let nextPipeId = state.nextPipeId;
      let score = state.score;
      let best = state.best;
      const updatedPipes: Pipe[] = [];

      for (const pipe of state.pipes) {
        const nextX = pipe.x - PIPE_SPEED * delta;
        if (nextX < PIPE_DESPAWN_X) {
          continue;
        }

        const scored =
          pipe.scored || nextX + PIPE_WIDTH * 0.5 < BIRD_X - BIRD_RADIUS;

        if (!pipe.scored && scored) {
          score += 1;
        }

        updatedPipes.push({ ...pipe, x: nextX, scored });
      }

      while (spawnTimer >= PIPE_INTERVAL) {
        spawnTimer -= PIPE_INTERVAL;
        const gapHeight = randomBetween(PIPE_GAP_MIN, PIPE_GAP_MAX);
        const gapY = randomBetween(PIPE_CENTER_MIN, PIPE_CENTER_MAX);
        updatedPipes.push({
          id: nextPipeId++,
          x: PIPE_SPAWN_X,
          gapY,
          gapHeight,
          scored: false,
        });
      }

      const hitGround = birdY - BIRD_RADIUS <= GROUND_LEVEL;
      if (hitGround) {
        birdY = GROUND_LEVEL + BIRD_RADIUS;
      }

      const hitCeiling = birdY + BIRD_RADIUS >= CEILING_LEVEL;
      if (hitCeiling) {
        birdY = CEILING_LEVEL - BIRD_RADIUS;
        birdVelocity = Math.min(0, birdVelocity);
      }

      let collided = false;

      if (!hitGround) {
        for (const pipe of updatedPipes) {
          const horizontal =
            BIRD_X + BIRD_RADIUS > pipe.x - PIPE_WIDTH * 0.5 &&
            BIRD_X - BIRD_RADIUS < pipe.x + PIPE_WIDTH * 0.5;

          if (!horizontal) {
            continue;
          }

          const upperBound = pipe.gapY + pipe.gapHeight * 0.5;
          const lowerBound = pipe.gapY - pipe.gapHeight * 0.5;

          if (birdY + BIRD_RADIUS > upperBound || birdY - BIRD_RADIUS < lowerBound) {
            collided = true;
            break;
          }
        }
      }

      const resolvedGameOver = hitGround || collided;
      const running = resolvedGameOver ? false : state.running;
      const gameOver = resolvedGameOver ? true : state.gameOver;
      const finalBest = resolvedGameOver ? Math.max(best, score) : best;
      const finalVelocity = resolvedGameOver ? 0 : birdVelocity;

      return {
        ...state,
        birdVelocity: finalVelocity,
        birdY,
        pipes: updatedPipes,
        spawnTimer,
        nextPipeId,
        score,
        best: finalBest,
        running,
        gameOver,
      };
    });
  },
  flap: () => {
    set((state) => {
      if (state.gameOver) {
        return {
          ...initialState,
          best: state.best,
          running: true,
          started: true,
          birdVelocity: FLAP_VELOCITY,
          pipes: [],
        };
      }

      if (!state.started) {
        return {
          ...state,
          running: true,
          started: true,
          birdVelocity: FLAP_VELOCITY,
        };
      }

      return {
        ...state,
        birdVelocity: FLAP_VELOCITY,
      };
    });
  },
  reset: () =>
    set((state) => ({
      ...initialState,
      best: state.best,
    })),
}));
