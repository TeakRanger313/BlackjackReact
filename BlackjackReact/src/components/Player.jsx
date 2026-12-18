import { useState } from "react";
import Card from "./Card";

const Player = () => {

    const [playerCards, setPlayerCards] = useState([{suit: "spade", rank: "A", points: 11}]);

    return (
        playerCards.map((card) => (
            <div key={card.suit + card.rank}>
                <Card info={card}/>
            </div>
        ))
    );
};

export default Player;