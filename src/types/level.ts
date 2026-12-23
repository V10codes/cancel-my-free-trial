import type React from 'react';

export interface LevelProps {
  onWin: () => void;
  onPenalty: (seconds: number, reason: string, isConfirmshame?: boolean) => void;
  setTimeMultiplier: (mult: number) => void;
}

export interface LevelDefinition {
  id: string;
  number: number;
  title: string;
  darkPattern: string;
  subtitle: string;
  isBoss?: boolean;
  component: React.FC<LevelProps>;
}
