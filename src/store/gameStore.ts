import { create } from 'zustand';
import { sound } from '../utils/sound';

export type GamePhase = 'intro' | 'playing' | 'won' | 'lost';

export interface PenaltyToast {
  id: number;
  message: string;
  seconds: number;
}

export const INITIAL_TIME_MS = 10 * 60 * 1000; // 10:00

interface GameState {
  phase: GamePhase;
  timeRemainingMs: number;
  timeSpeedMultiplier: number;
  currentLevelIndex: number;
  levelToken: number; // unique per level played; lets nextLevel ignore stale or repeated wins
  levelOrder: number[]; // indices into LEVELS (0..14), always followed by 15 (Boss)
  shuffleEnabled: boolean;
  penaltiesCount: number;
  totalPenaltySeconds: number;
  confirmshameCount: number;
  bossOnlyRun: boolean;
  muted: boolean;
  lastPenaltyToast: PenaltyToast | null;
  shakeNonce: number;

  startGame: (shuffle?: boolean) => void;
  startBossOnly: () => void;
  tick: (deltaMs: number) => void;
  nextLevel: (token: number) => void;
  addPenalty: (seconds: number, reason: string, isConfirmshame?: boolean) => void;
  setTimeMultiplier: (mult: number) => void;
  toggleMute: () => void;
  setShuffleEnabled: (val: boolean) => void;
  resetGame: () => void;
}

function buildOrder(shuffle: boolean): number[] {
  const base = Array.from({ length: 15 }, (_, i) => i);
  if (shuffle) {
    for (let i = base.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [base[i], base[j]] = [base[j], base[i]];
    }
  }
  base.push(15); // Boss always last
  return base;
}

let toastId = 1;

export const useGameStore = create<GameState>((set, get) => ({
  phase: 'intro',
  timeRemainingMs: INITIAL_TIME_MS,
  timeSpeedMultiplier: 1,
  currentLevelIndex: 0,
  levelToken: 0,
  levelOrder: buildOrder(false),
  shuffleEnabled: false,
  penaltiesCount: 0,
  totalPenaltySeconds: 0,
  confirmshameCount: 0,
  bossOnlyRun: false,
  muted: false,
  lastPenaltyToast: null,
  shakeNonce: 0,

  startGame: (shuffle) => {
    const useShuffle = shuffle ?? get().shuffleEnabled;
    sound.stopHoldMusic();
    sound.playClick();
    set({
      phase: 'playing',
      timeRemainingMs: INITIAL_TIME_MS,
      timeSpeedMultiplier: 1,
      currentLevelIndex: 0,
      levelToken: get().levelToken + 1,
      levelOrder: buildOrder(useShuffle),
      shuffleEnabled: useShuffle,
      penaltiesCount: 0,
      totalPenaltySeconds: 0,
      confirmshameCount: 0,
      bossOnlyRun: false,
      lastPenaltyToast: null,
    });
  },

  startBossOnly: () => {
    sound.stopHoldMusic();
    sound.playClick();
    set({
      phase: 'playing',
      timeRemainingMs: 3 * 60 * 1000, // 3:00 boss rush
      timeSpeedMultiplier: 1,
      currentLevelIndex: 15,
      levelToken: get().levelToken + 1,
      levelOrder: buildOrder(false),
      penaltiesCount: 0,
      totalPenaltySeconds: 0,
      confirmshameCount: 0,
      bossOnlyRun: true,
      lastPenaltyToast: null,
    });
  },

  tick: (deltaMs) => {
    const state = get();
    if (state.phase !== 'playing') return;
    const nextMs = Math.max(0, state.timeRemainingMs - deltaMs * state.timeSpeedMultiplier);
    if (nextMs <= 0) {
      sound.stopHoldMusic();
      sound.playChaChing();
      set({ timeRemainingMs: 0, phase: 'lost', timeSpeedMultiplier: 1 });
    } else {
      set({ timeRemainingMs: nextMs });
    }
  },

  nextLevel: (token) => {
    const state = get();
    // Ignore double-clicks during the exit animation and delayed wins that land after the clock ran out
    if (state.phase !== 'playing' || token !== state.levelToken) return;
    sound.stopHoldMusic();
    if (state.currentLevelIndex >= state.levelOrder.length - 1) {
      sound.playVictory();
      set({ phase: 'won', timeSpeedMultiplier: 1 });
    } else {
      sound.playLevelClear();
      set({
        currentLevelIndex: state.currentLevelIndex + 1,
        levelToken: state.levelToken + 1,
        timeSpeedMultiplier: 1,
      });
    }
  },

  addPenalty: (seconds, reason, isConfirmshame = false) => {
    const state = get();
    if (state.phase !== 'playing') return;
    sound.playPenalty();
    const nextMs = Math.max(0, state.timeRemainingMs - seconds * 1000);
    const nextToast: PenaltyToast = {
      id: toastId++,
      message: reason,
      seconds,
    };
    if (nextMs <= 0) {
      sound.stopHoldMusic();
      sound.playChaChing();
      set({
        timeRemainingMs: 0,
        phase: 'lost',
        penaltiesCount: state.penaltiesCount + 1,
        totalPenaltySeconds: state.totalPenaltySeconds + seconds,
        confirmshameCount: state.confirmshameCount + (isConfirmshame ? 1 : 0),
        lastPenaltyToast: nextToast,
        shakeNonce: state.shakeNonce + 1,
      });
    } else {
      set({
        timeRemainingMs: nextMs,
        penaltiesCount: state.penaltiesCount + 1,
        totalPenaltySeconds: state.totalPenaltySeconds + seconds,
        confirmshameCount: state.confirmshameCount + (isConfirmshame ? 1 : 0),
        lastPenaltyToast: nextToast,
        shakeNonce: state.shakeNonce + 1,
      });
    }
  },

  setTimeMultiplier: (mult) => set({ timeSpeedMultiplier: mult }),

  toggleMute: () => {
    const next = !get().muted;
    sound.muted = next;
    if (next) sound.stopHoldMusic();
    set({ muted: next });
  },

  setShuffleEnabled: (val) => set({ shuffleEnabled: val }),

  resetGame: () => {
    sound.stopHoldMusic();
    set({
      phase: 'intro',
      timeRemainingMs: INITIAL_TIME_MS,
      timeSpeedMultiplier: 1,
      currentLevelIndex: 0,
      lastPenaltyToast: null,
    });
  },
}));
