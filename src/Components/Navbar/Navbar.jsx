import React from "react";
import { SiBitcoinsv } from "react-icons/si";

const Navbar = ({credit}) => {

  return (
    <div>
      <div className="navbar bg-base-100">
        <div className="flex-1">
          <img className="w-16" src="src\assets\logo-footer.png" alt="" />
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1 text-gray-700">
            <li>
              <a>Home</a>
            </li>
            <li>
              <a>Fixture</a>
            </li>
            <li>
              <a>Teams</a>
            </li>
            <li>
              <a>Schedules</a>
            </li>
            <li className="border border-gray-300 rounded-xl">
              <a className="text-black">
                {credit} Coin <SiBitcoinsv fill="orange" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
