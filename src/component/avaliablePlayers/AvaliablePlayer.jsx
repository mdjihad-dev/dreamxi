import { use, useState } from "react";
import Player from "../player/Player";
import Selected from "../selected/Selected";

const AvaliablePlayer = ({playerData, setCoin, coin}) => {

    const [select, setSelect] = useState(false);

    const [selectedPlayer, setSelectedPlayer] = useState([])

    const cardData = use(playerData);
    return (
        <div className="py-16">
            <div className="flex justify-between items-center py-10">

                {!select ? <h2 className="font-semibold">Available Players</h2>
                 : <h2 className="font-semibold">Selected Players ({selectedPlayer.length} / {cardData.length})</h2> }

                <div className="space-x-4">

                    <button onClick={() => setSelect(false)}
                        className={`btn ${!select ? 'bg-amber-500' : ''}`}>
                        Available
                     </button>
                     
                    <button onClick={() => setSelect(true)}
                        className={`btn ${select ? 'bg-amber-500' : ''}`}>
                            Selected ({selectedPlayer.length})
                    </button>
                </div>
            </div>
            <div>
                {
                    !select ?
                        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                        {
                            cardData.map(data =>
                            <Player
                                selectedPlayer={selectedPlayer}
                                setSelectedPlayer={setSelectedPlayer}
                                coin={coin}
                                setCoin={setCoin}
                                key={data.id}
                                data={data}
                            />
                            )
                        }
                        </div>
                        :
                        <Selected coin={coin} setCoin={setCoin} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}></Selected>
                    }
            </div>
        </div>
    );
};

export default AvaliablePlayer;