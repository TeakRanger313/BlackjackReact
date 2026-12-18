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

    return (
        <div className="interaction">
            <div className="stakeHandler">
                <input type="number" value={stake} readOnly/>
                <button onClick={raiseStake}>Up</button>
                <button onClick={lowerStake}>Down</button>
            </div>
            <div className="actionHandler">
                <button>Hit</button>
                <button>Stand</button>
                <button>Split</button>
                <button>Double</button>
            </div>
        </div>
    );
};
export default InteractionMenu;