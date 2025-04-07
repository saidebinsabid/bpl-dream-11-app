import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./Components/Banner/Banner";
import Navbar from "./Components/Navbar/Navbar";
import Button from "./Components/Button/Button";
import Players from "./Components/Players/Players";
import SelectedPlayer from "./Components/SelectedPlayers/SelectedPlayers";

const playerPromise = fetch("Player.json").then((res) => res.json());
function App() {
  const [credit, setCredit] = useState(0);
  const [activeButton, setActiveButton] = useState("available");
  const handleCredit = () => {
    setCredit((credit) => credit + 1);
  };

  const [selectedPlayer, setSelectedPlayer] = useState([]);
  const handleSelectedPlayer = (player) => {
    // console.log("Bottle Will be added", player);
    const newSelectedPlayer = [...selectedPlayer, player];
    setSelectedPlayer(newSelectedPlayer);
  };

  return (
    <>
      <Navbar credit={credit}></Navbar>
      <Banner handleCredit={handleCredit}></Banner>
      <Button
        setActiveButton={setActiveButton}
        activeButton={activeButton}
        selectedPlayer={selectedPlayer}
      ></Button>
      <Suspense fallback={<h3>Nadir's Going.....</h3>}>
        {activeButton === "available" && (
          <Players
            playerPromise={playerPromise}
            handleSelectedPlayer={handleSelectedPlayer}
            credit={credit}
          ></Players>
        )}
        {activeButton === "selectedPlayers" && (
          <SelectedPlayer selectedPlayer={selectedPlayer}></SelectedPlayer>
        )}
      </Suspense>
    </>
  );
}

export default App;
