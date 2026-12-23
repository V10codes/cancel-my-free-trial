import React, { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GameHeader } from './components/GameHeader';
import { IntroScreen } from './components/IntroScreen';
import { WinScreen } from './components/WinScreen';
import { LoseScreen } from './components/LoseScreen';
import { LEVELS } from './levels';
import { useGameStore } from './store/gameStore';

export const App: React.FC = () => {
  const {
    phase,
    currentLevelIndex,
    levelToken,
    levelOrder,
    tick,
    nextLevel,
    addPenalty,
    setTimeMultiplier,
    shakeNonce,
  } = useGameStore();

  // Global 100ms timer loop
  useEffect(() => {
    if (phase !== 'playing') return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      tick(now - last);
      last = now;
    }, 100);
    return () => clearInterval(id);
  }, [phase, tick]);

  // Replay the shake on each penalty without remounting <main>, so the level keeps its progress
  const mainRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = mainRef.current;
    if (!el || shakeNonce === 0) return;
    el.classList.remove('screen-shake');
    void el.offsetWidth; // force a reflow so the CSS animation restarts
    el.classList.add('screen-shake');
  }, [shakeNonce]);

  // Must stay stable between timer ticks: levels use onWin as an effect dependency
  const handleWin = useCallback(() => nextLevel(levelToken), [nextLevel, levelToken]);

  const activeLevelIdx = levelOrder[currentLevelIndex] ?? 0;
  const activeLevel = LEVELS[activeLevelIdx];
  const LevelComponent = activeLevel.component;

  return (
    <div className="app-shell">
      <GameHeader />

      <main ref={mainRef} className="main-stage">
        {phase === 'intro' && <IntroScreen />}
        {phase === 'won' && <WinScreen />}
        {phase === 'lost' && <LoseScreen />}

        {phase === 'playing' && (
          <>
            <div className="level-banner">
              <div>
                <span className={`badge ${activeLevel.isBoss ? 'badge-danger' : 'badge-brand'}`}>
                  {activeLevel.isBoss
                    ? '👑 FINAL BOSS'
                    : `Level ${currentLevelIndex + 1} • ${activeLevel.darkPattern}`}
                </span>
                <h2>{activeLevel.title}</h2>
                <p>{activeLevel.subtitle}</p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeLevel.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
              >
                <LevelComponent
                  onWin={handleWin}
                  onPenalty={addPenalty}
                  setTimeMultiplier={setTimeMultiplier}
                />
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </main>
    </div>
  );
};

export default App;
