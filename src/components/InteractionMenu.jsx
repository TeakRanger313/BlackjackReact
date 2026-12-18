import {useState} from 'react';
import './InteractionMenu.css'

const InteractionMenu = (props) => {

    const [stake, setStake] = useState(10);
    const raiseStake = () => {
        setStake(stake + 5);
    };
    const lowerStake = () => {
        setStake(stake - 5);
    };
    const performAction = (event) => {
        props.onAction(event.target.innerHTML.toLowerCase());
    };

    return (
        <div className="interaction">
            <div className="stakeHandler">
                <input type="number" value={stake} readOnly/>
                <button onClick={raiseStake}>Up</button>
                <button onClick={lowerStake}>Down</button>
            </div>
            <div className="actionHandler">
                <button onClick={performAction}>Hit</button>
                <button onClick={performAction}>Stand</button>
                <button onClick={performAction}>Split</button>
                <button onClick={performAction}>Double</button>
            </div>
        </div>
    );
};
export default InteractionMenu;