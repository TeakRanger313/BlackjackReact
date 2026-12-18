const Card = (props) => {

    let card = props.info;

    return (
        <p>
            {card.rank} card
        </p>    
    );
};

export default Card;