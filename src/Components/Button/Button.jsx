const Button = ({ setActiveButton, activeButton, selectedPlayer }) => {
  const baseStyle = "btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl";
  const activeStyle = "bg-[#E7FE29] text-black";
  const inactiveStyle = "bg-gray-200";
  return (
    <div className="w-11/12 mx-auto my-24 flex justify-end gap-20">
      <button
        onClick={() => setActiveButton("available")}
        className={`${baseStyle} ${
          activeButton === "available" ? activeStyle : inactiveStyle
        }`}
      >
        Available
      </button>
      <button
        onClick={() => setActiveButton("selectedPlayers")}
        className={`${baseStyle} ${
          activeButton === "selectedPlayers" ? activeStyle : inactiveStyle
        }`}
      >
        Selected {`(${selectedPlayer.length})`}
      </button>
    </div>
  );
};

export default Button;
