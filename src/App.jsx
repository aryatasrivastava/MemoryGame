import { useEffect, useState } from "react";
import { Card } from "./components/Card";
import { GameHeader } from "./components/GameHeader";

const cardValues = [
  "🥳", "😘", "😊", "😎", "😂", "😉", "🤗", "😵‍💫",
  "🥳", "😘", "😊", "😎", "😂", "😉", "🤗", "😵‍💫",
];

function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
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

    const newCards = cards.map((c) =>{
     if( c.id === card.id) 
       {
        return{ ...c, isFlipped: true };
       }
        else {
         return c;
        } 
  });

    setCards(newCards);
    const newFlippedCards = [...flippedCards, card.id]
    setFlippedCards(newFlippedCards);

    if(flippedCards.length === 1)
    {
      const firstCard = cards[flippedCards[0]]

      if(firstCard.value === card.value)
      {
        setMatchedCards((prev) => [...prev, firstCard.id, card.id] );
        
        const newMatchedCards = cards.map((c) =>{
     if( c.id === card.id  || c.id === firstCard.id) 
       {
        return{ ...c, isMatched: true };
       }
        else {
         return c;
        } 
  });
      } else {
        setTimeout (() => {

        }, 1000)
        const flippedBackCard = newCards.map((c) => {
        if(newFlippedCards.includes(c.id)|| c.id === card.id) {
          return {...c,isFlipped:false}
        }else{
          return c;
        }
        });
        setCards(flippedBackCard);
        setFlippedCards([]);
      }
    }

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
