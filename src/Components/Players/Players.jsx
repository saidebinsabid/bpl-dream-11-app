import React, { use } from "react";
import Player from "../Player/Player";

const Players = ({ playerPromise, handleSelectedPlayer, credit }) => {
  const players = use(playerPromise);
  // console.log(players);
  return (
    <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {players.map((player) => (
        <Player
          key={player.id}
          player={player}
          handleSelectedPlayer={handleSelectedPlayer}
          credit={credit}
        ></Player>
      ))}
    </div>
  );
};

export default Players;
