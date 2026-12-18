function DrawCard(availableCards) {
    
    let deckSize = availableCards.length;
    let drawnCard = availableCards[Math.floor(Math.random() * deckSize)];
    
    return drawnCard;
};
export default DrawCard;