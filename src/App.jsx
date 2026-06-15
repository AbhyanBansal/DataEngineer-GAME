import React, { useState, useEffect, useMemo } from 'react';
import { SERVICES, PIPELINE_SLOTS, GAME_STATES } from './game/constants';
import ToolboxItem from './game/ToolboxItem';
import PipelineCanvas from './game/PipelineCanvas';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import confetti from 'canvas-confetti';
import './App.css';

// Fisher-Yates shuffle
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function App() {
  const [gameState, setGameState] = useState(GAME_STATES.PLAYING);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300);
  const [placedServices, setPlacedServices] = useState({});

  // Shuffle services once on mount (and on reset)
  const [shuffledServices, setShuffledServices] = useState(() => shuffle(SERVICES));

  // Timer effect
  useEffect(() => {
    let timer;
    if (gameState === GAME_STATES.PLAYING && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === GAME_STATES.PLAYING) {
      setGameState(GAME_STATES.FAILED);
      toast.error("⏱️ Time's up! The pipeline crashed.", {
        theme: 'dark',
        icon: '💥',
      });
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const handleDrop = (slotId, serviceId) => {
    if (gameState !== GAME_STATES.PLAYING) return;

    const isAlreadyPlaced = Object.values(placedServices).includes(serviceId);
    if (isAlreadyPlaced) {
      const oldSlotId = Object.keys(placedServices).find(key => placedServices[key] === serviceId);
      setPlacedServices(prev => {
        const next = { ...prev };
        delete next[oldSlotId];
        return { ...next, [slotId]: serviceId };
      });
      return;
    }

    setPlacedServices(prev => ({ ...prev, [slotId]: serviceId }));

    const slot = PIPELINE_SLOTS.find(s => s.id === slotId);
    if (slot.expectedService === serviceId) {
      setScore(prev => prev + 100);
      toast.success('✅ Correct placement! +100', {
        theme: 'dark',
        autoClose: 1500,
        hideProgressBar: true,
        position: 'bottom-right',
      });
    } else {
      setScore(prev => prev - 25);
      toast.warn('⚠️ Wrong slot! -25 points', {
        theme: 'dark',
        autoClose: 1500,
        hideProgressBar: true,
        position: 'bottom-right',
      });
    }
  };

  const handleRemove = (slotId) => {
    if (gameState !== GAME_STATES.PLAYING) return;
    setPlacedServices(prev => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  const handleRunPipeline = () => {
    setGameState(GAME_STATES.VALIDATING);

    setTimeout(() => {
      let allCorrect = true;
      PIPELINE_SLOTS.forEach(slot => {
        if (placedServices[slot.id] !== slot.expectedService) {
          allCorrect = false;
        }
      });

      if (allCorrect) {
        setGameState(GAME_STATES.SUCCESS);
        const timeBonus = timeLeft;
        setScore(prev => prev + 1000 + timeBonus);

        // Multiple confetti bursts
        const end = Date.now() + 2000;
        const colors = ['#AE275F', '#124B8D', '#10b981', '#f59e0b', '#ffffff'];
        (function frame() {
          confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors });
          confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors });
          if (Date.now() < end) requestAnimationFrame(frame);
        })();

        toast.success(`🚀 Pipeline deployed! +1000 bonus, +${timeBonus} time bonus!`, {
          theme: 'dark',
          position: 'top-center',
          autoClose: 6000,
          icon: '🎉',
        });
      } else {
        setGameState(GAME_STATES.FAILED);
        toast.error('💀 Pipeline crashed! Some services are in the wrong slots.', {
          theme: 'dark',
          position: 'top-center',
          autoClose: 5000,
          icon: '🔥',
        });
      }
    }, 2000);
  };

  const handleReset = () => {
    setGameState(GAME_STATES.PLAYING);
    setPlacedServices({});
    setScore(0);
    setTimeLeft(300);
    setShuffledServices(shuffle(SERVICES)); // Re-shuffle on reset
  };

  const availableServices = shuffledServices.filter(
    s => !Object.values(placedServices).includes(s.id)
  );
  const isPipelineFull = Object.keys(placedServices).length === PIPELINE_SLOTS.length;

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="game-container">
      <ToastContainer />
      {/* Header */}
      <header className="game-header">
        <div className="brand">
          <span className="brand-emoji">🔧</span>
          <div className="brand-text">
            <div className="game-title">Data Pipeline Game</div>
            <div className="game-subtitle">Drag. Drop. Deploy.</div>
          </div>
        </div>
        <div className="game-stats">
          <div className="score">⚡ {score}</div>
          <div className={`timer ${timeLeft <= 60 ? 'timer-urgent' : ''}`}>
            🕐 {formatTime(timeLeft)}
          </div>
        </div>
      </header>

      {/* Main Area */}
      <main className="game-main">
        {/* Toolbox (Left) */}
        <aside className="toolbox">
          <div className="toolbox-header">
            🧩 Services ({availableServices.length})
          </div>
          <div className="toolbox-items">
            {availableServices.map(service => (
              <ToolboxItem key={service.id} service={service} />
            ))}
            {availableServices.length === 0 && (
              <div className="toolbox-empty">
                All services placed!<br />Hit <strong>Deploy Pipeline</strong> 🚀
              </div>
            )}
          </div>
        </aside>

        {/* Canvas (Center) */}
        <PipelineCanvas
          slots={PIPELINE_SLOTS}
          placedServices={placedServices}
          onDrop={handleDrop}
          onRemove={handleRemove}
          gameState={gameState}
          SERVICES={SERVICES}
        />
      </main>

      {/* Control Panel (Bottom) */}
      <footer className="control-panel">
        <button className="btn btn-secondary" onClick={handleReset}>
          🔄 Reset
        </button>
        <button
          className="btn btn-primary"
          onClick={handleRunPipeline}
          disabled={!isPipelineFull || gameState === GAME_STATES.VALIDATING || gameState === GAME_STATES.SUCCESS}
        >
          {gameState === GAME_STATES.VALIDATING ? '⏳ Validating...' : '🚀 Deploy Pipeline'}
        </button>
      </footer>
    </div>
  );
}

export default App;
