// src/components/FoodCard.js
import React from 'react';

const FoodCard = ({ card, onClick, disabled }) => {
  const handleClick = () => {
    if (!disabled && !card.matched && !card.flipped) {
      onClick(card);
    }
  };

  return (
    <button
      className={`card ${card.flipped || card.matched ? 'card--flipped' : ''}`}
      onClick={handleClick}
      aria-label={card.name}
    >
      <div className="card-inner">
        {card.flipped || card.matched ? (
          <>
            <img src={card.image} alt={card.name} className="card-image" />
            <span className="card-name">{card.name}</span>
          </>
        ) : (
          <span className="card-back-text">Tap to reveal</span>
        )}
      </div>
    </button>
  );
};

export default FoodCard;
