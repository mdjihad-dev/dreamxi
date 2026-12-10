import { useState } from "react";
import { FaFlag } from "react-icons/fa";
import { toast } from "react-toastify";

const Player = ({ data, setCoin, coin, selectedPlayer, setSelectedPlayer }) => {
  const {
    name,
    country,
    role,
    rating,
    battingStyle,
    bowlingStyle,
    price,
    image,
  } = data;


  const [isSelect, setIsSelect] = useState(false)
   
  const handleBlance = () => {
    
    let newCoin = coin - data.price;
    
    if(newCoin >= 0) {
      setCoin(coin - data.price)
    }
    else {
      toast.error('In suficient balance')
      return;
    }
    toast.success(`${data.name} is Selected`)
    setIsSelect(true)

    setSelectedPlayer([...selectedPlayer, data])
  };

  return (
    <div className="card bg-base-100 border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 p-4 rounded-2xl">

      {/* Player Image */}
      <figure className="w-full h-56 bg-gray-100 rounded-xl overflow-hidden">
        <img
          className="w-full h-full object-cover"
          src={image}
          alt={name}
        />
      </figure>

      {/* Player Name */}
      <div className="mt-4">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold text-gray-800">
            {name}
          </h2>
        </div>

        {/* Country & Role */}
        <div className="flex justify-between items-center mt-3">
          <p className="text-gray-500 text-sm flex gap-2 items-center">
            <FaFlag /> {country}
          </p>

          <span className="badge badge-outline badge-primary font-medium">
            {role}
          </span>
        </div>
      </div>

      <div className="divider my-2"></div>

      {/* Rating */}
      <div className="flex justify-between items-center">
        <span className="text-base font-semibold text-gray-600">
          Player Rating
        </span>
        <span className="font-bold text-yellow-500">
          ⭐ {rating}
        </span>
      </div>

      {/* Player Details */}
      <div className="mt-4 space-y-3">
        <div className="flex justify-between items-center">
          <p className="text-xs text-gray-600 font-semibold uppercase">
            Batting Style
          </p>
          <p className="text-sm font-medium text-gray-700">
            {battingStyle}
          </p>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-xs text-gray-400 font-semibold uppercase">
            Bowling Style
          </p>
          <p className="text-sm font-medium text-gray-700">
            {bowlingStyle}
          </p>
        </div>
      </div>

      <div className="divider my-2"></div>

      {/* Price & Button */}
      <div className="flex justify-between items-center gap-2">
        <div>
          <p className="text-xs text-gray-400">Player Price</p>
          <h3 className="text-lg font-bold text-gray-800">
            ${price}
          </h3>
        </div>

        <button onClick={handleBlance} className={`btn btn-primary btn-sm rounded-lg ${isSelect ? 'bg-gray-300 border-none' : ''}`}>
            {isSelect ? 'Selected' : 'Choose Player'}
        </button>
      </div>

    </div>
  );
};

export default Player;
