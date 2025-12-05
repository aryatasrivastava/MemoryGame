import { useEffect, useState } from "react";
import { Card } from "./components/Card";
import { GameHeader } from "./components/GameHeader";

const cardValues = [
  "🥳", "😘", "😊", "😎", "😂", "😉", "🤗", "😵‍💫",
  "🥳", "😘", "😊", "😎", "😂", "😉", "🤗", "😵‍💫",
];

function App() {
  const [cards, setCards] = useState([]);

  const initilaizeGame = () => {
    const finalCards = cardValues.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(finalCards);
  };

  useEffect(() => {
    initilaizeGame();
  }, []);

  const handleCardClick = (card) => {
    if (card.isFlipped || card.isMatched) return;

    const newCards = cards.map((c) =>
      c.id === card.id ? { ...c, isFlipped: true } : c
    );

    setCards(newCards);
  };

  return (
    <div className="app">
      <GameHeader score={3} moves={10} />

      <div className="cards-grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={handleCardClick}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
