import React from "react";
import bgImage from "../../assets/bg-shadow.png";
import bannerImage from "../../assets/banner-main.png";

const Banner = ({ handleCredit }) => {
  return (
    <div
      className="w-11/12 mx-auto rounded-2xl"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="flex justify-center items-center text-center">
        <div>
          <img className="mx-auto" src={bannerImage} alt="Banner" />
          <h1 className="text-3xl font-bold">
            Assemble Your Ultimate Dream 11 Cricket Team
          </h1>
          <p className="py-6 text-gray-600">Beyond Boundaries Beyond Limits</p>
          <button onClick={handleCredit} className="btn bg-[#E7FE29]">
            Claim Free Credit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
