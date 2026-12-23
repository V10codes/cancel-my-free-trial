import React, { useEffect } from 'react';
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

  const activeLevelIdx = levelOrder[currentLevelIndex] ?? 0;
  const activeLevel = LEVELS[activeLevelIdx];
  const LevelComponent = activeLevel.component;

  return (
    <div className="app-shell">
      <GameHeader />

      <main key={shakeNonce} className={`main-stage ${shakeNonce > 0 ? 'screen-shake' : ''}`}>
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
                  onWin={nextLevel}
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
