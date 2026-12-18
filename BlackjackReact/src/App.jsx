import { useState, useEffect } from 'react'
import InteractionMenu from './components/InteractionMenu';
import Player from './components/Player';
import Dealer from './components/Dealer';
import './App.css'

function App() {

  const SUITS = [
    { suit: "hearts"},
    { suit: "diamonds"},
    { suit: "clubs"},
    { suit: "spades"},
  ];

  const RANKS = [
    { rank: "A", points: 11, altPoints: 1 },
    { rank: "2", points: 2 },
    { rank: "3", points: 3 },
    { rank: "4", points: 4 },
    { rank: "5", points: 5 },
    { rank: "6", points: 6 },
    { rank: "7", points: 7 },
    { rank: "8", points: 8 },
    { rank: "9", points: 9 },
    { rank: "10", points: 10 },
    { rank: "J", points: 10 },
    { rank: "Q", points: 10 },
    { rank: "K", points: 10 },
  ];

  const allCards = SUITS.flatMap((suit) =>
    RANKS.map(({ rank, points, altPoints }) => ({
      suit,
      rank,
      points,
      ...(altPoints !== undefined ? { altPoints } : {}),
    }))
  );

  let drawnCard;
  useEffect(() => {
    drawnCard = {suit: "", rank: "", points: 0}
  }, [])
  function CardDrawnHandler(newCard) {
    drawnCard = newCard;
  }

  const [lastAction, setLastAction] = useState("");
  
  const [availableCards, setAvailableCards] = useState(allCards);
  useEffect(() => {
    setAvailableCards(availableCards.filter((card) => (card.suit != drawnCard.suit && card.rank != drawnCard.rank)))
  }
  , [drawnCard])

  return (
    <>
      <Dealer />
      <Player action={lastAction}/>
      <InteractionMenu onAction={setLastAction}/>
    </>
  )
}

export default App
