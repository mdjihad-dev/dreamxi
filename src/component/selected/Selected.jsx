import { MdDelete } from "react-icons/md";

const Selected = ({selectedPlayer, setSelectedPlayer, coin, setCoin }) => {

    const handleDeletPlayer = (player) => {
        const filterData = selectedPlayer.filter(playerData => playerData.name !== player.name)
        setSelectedPlayer(filterData)
        setCoin(coin + player.price)
    }
    return (
        <div>
            <h1>Select player</h1>
            <div>
                {
                    selectedPlayer.map(player => {
                        return (
                            
                            <div key={player.id} className="flex items-center justify-between border border-gray-200 rounded-xl p-3 bg-white hover:shadow-sm transition">

                                <div className="flex items-center gap-4">
                                    <img
                                    className="w-20 h-20 rounded-lg object-cover"
                                    src={player.image}
                                    alt={player.name}
                                    />

                                    <div className="space-y-2">
                                    <h3 className="font-semibold text-lg text-gray-800">
                                        {player.name}
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        {player.battingStyle}
                                    </p>

                                    <p className="font-semibold textarea-xs text-gray-700">
                                        ${player.price.toLocaleString("en-US")}
                                    </p>
                                    </div>
                                </div>

                                <button className="text-red-500 hover:text-red-700 p-2 btn">
                                    <MdDelete onClick={() => handleDeletPlayer(player)} size={22} />
                                </button>
                            </div>
                        )
                     }
                    )
                }
            </div>
        </div>
    );
};
export default Selected;