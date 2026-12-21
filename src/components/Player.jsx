import { useEffect, useState } from "react";
import Card from "./Card";
import DrawCard from "../functions/DrawCard";

const Player = (props) => {

    const availableCards = props.cards;
    const [playerCards, setPlayerCards] = useState([]);

    useEffect(() => {
        ActionHandler(props.action)
    }, [props.action]);

    function ActionHandler(action) {

        switch(action) {
            case "hit":
                let drawnCard = DrawCard(availableCards);
                setPlayerCards((prevCards) => [...prevCards, drawnCard]);
                props.onPoints((prevPoints) => (prevPoints + drawnCard.points))
                props.onCardDraw(drawnCard);
                props.onAction("");
                break;

        };
    }

    return (
        playerCards.map((card) => (
            <div key={card.suit + card.rank}>
                <Card info={card}/>
            </div>
        ))
    );
};

export default Player;