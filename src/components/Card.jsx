const Card = (props) => {

    let card = props.info;

    return (
        <p>
            {card.rank + " " + card.suit}
        </p>    
    );
};

export default Card;