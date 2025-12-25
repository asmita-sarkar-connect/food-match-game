// src/App.js
import React, { useEffect, useState } from 'react';
import FoodCard from './components/FoodCard';
import { FOOD_CARDS } from './data/foods';
import './styles.css';

const duplicateAndShuffle = () => {
  const duplicated = [...FOOD_CARDS, ...FOOD_CARDS].map((card, index) => ({
    ...card,
    uid: `${card.id}-${index}`,
    flipped: false,
    matched: false
  }));

  for (let i = duplicated.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [duplicated[i], duplicated[j]] = [duplicated[j], duplicated[i]];
  }
  return duplicated;
};

function App() {
  const [cards, setCards] = useState([]);
  const [firstChoice, setFirstChoice] = useState(null);
  const [secondChoice, setSecondChoice] = useState(null);
  const [moves, setMoves] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    startNewGame();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    let interval = null;
    if (startTime && !gameOver) {
      interval = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [startTime, gameOver]);

  useEffect(() => {
    if (firstChoice && secondChoice) {
      setDisabled(true);
      if (firstChoice.id === secondChoice.id) {
        setCards(prev =>
          prev.map(card =>
            card.id === firstChoice.id ? { ...card, matched: true } : card
          )
        );
        resetTurn();
      } else {
        setTimeout(() => {
          setCards(prev =>
            prev.map(card =>
              card.uid === firstChoice.uid || card.uid === secondChoice.uid
                ? { ...card, flipped: false }
                : card
            )
          );
          resetTurn();
        }, 700);
      }
    }
  }, [firstChoice, secondChoice]);

  useEffect(() => {
    if (cards.length && cards.every(card => card.matched)) {
      setGameOver(true);
    }
  }, [cards]);

  const startNewGame = () => {
    const shuffled = duplicateAndShuffle();
    setCards(
      shuffled.map(card => ({
        ...card,
        flipped: false,
        matched: false
      }))
    );
    setMoves(0);
    setFirstChoice(null);
    setSecondChoice(null);
    setDisabled(false);
    setGameOver(false);
    setElapsed(0);
    setStartTime(Date.now());
  };

  const handleCardClick = card => {
    if (disabled) return;

    setCards(prev =>
      prev.map(c =>
        c.uid === card.uid ? { ...c, flipped: true } : c
      )
    );

    if (!firstChoice) {
      setFirstChoice(card);
    } else if (!secondChoice && card.uid !== firstChoice.uid) {
      setSecondChoice(card);
      setMoves(prev => prev + 1);
    }
  };

  const resetTurn = () => {
    setFirstChoice(null);
    setSecondChoice(null);
    setDisabled(false);
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div>
          <h1 className="app-title">Food Match</h1>
          <p className="app-subtitle">
            Flip the cards and find all the tasty pairs.
          </p>
        </div>
        <button className="primary-btn" onClick={startNewGame}>
          New game
        </button>
      </header>

      <section className="app-status">
        <div className="status-pill">
          <span className="status-label">Moves</span>
          <span className="status-value">{moves}</span>
        </div>
        <div className="status-pill">
          <span className="status-label">Time</span>
          <span className="status-value">{elapsed}s</span>
        </div>
        <div className="status-pill">
          <span className="status-label">Matches</span>
          <span className="status-value">
            {cards.filter(c => c.matched).length / 2}/{FOOD_CARDS.length}
          </span>
        </div>
      </section>

      <main className="board-wrapper">
        <div className="card-grid">
          {cards.map(card => (
            <FoodCard
              key={card.uid}
              card={card}
              onClick={handleCardClick}
              disabled={disabled}
            />
          ))}
        </div>
      </main>

      {gameOver && (
        <div className="result-banner">
          <h2>Delicious!</h2>
          <p>
            You matched all {FOOD_CARDS.length} food pairs in {moves} moves
            and {elapsed}s.
          </p>
          <button className="secondary-btn" onClick={startNewGame}>
            Play again
          </button>
        </div>
      )}

      <footer className="app-footer">
        <span>Food matching memory game</span>
      </footer>
    </div>
  );
}

export default App;
