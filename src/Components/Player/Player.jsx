import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { FaFlag } from "react-icons/fa6";
const Player = ({ player, handleSelectedPlayer, credit }) => {
  // console.log(player.name);
  return (
    <div>
      <div className="card bg-base-100 shadow-sm">
        <figure>
          <img className="p-2 rounded-4xl" src={player.image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            <FaUserCircle />
            {player.name}
          </h2>
          <div className="flex justify-between border-b border-gray-300 py-4">
            <p className="flex gap-2 text-[#131313] text-base">
              <FaFlag fill="gray" size={18} /> {player.country}
            </p>
            <span className="bg-gray-100 rounded px-4 py-2">{player.role}</span>
          </div>
          <div>
            <h1 className="font-semibold">Rating</h1>
            <div className="flex justify-between mt-2">
              <span className="font-semibold">{player.batting_type}</span>
              <span className="text-gray-500">{player.bowling_type}</span>
            </div>
            <div className="flex justify-between mt-2">
              <span className="font-semibold">
                Price: {player.bidding_price}
              </span>
              <button
                onClick={() => {
                  if (credit >= 1) {
                    handleSelectedPlayer(player);
                  } else {
                    alert("You have not sufficient Coin!!");
                  }
                }}
              >
                <span className="border border-gray-300 px-4 bg-gray-50 rounded">
                  Choose Player
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
