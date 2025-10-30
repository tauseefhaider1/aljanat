import React from "react";
import img4 from "../assets/img4.webp";
import { NavLink } from "react-router-dom";

const Frdes = () => {
  return (
    <NavLink to="/women" className="relative cursor-pointer block no-underline">
      <img
        src={img4}
        alt="Women's collection"
        className="h-[530px] w-full object-cover"
      />

      {/* Text container */}
      <div className="absolute inset-0 flex flex-col right-2 p-2.5 bottom-12 items-end justify-end text-end text-white">
        <h1 className="text-5xl font-bold">WOMEN</h1>
        <p className="text-lg mt-4">
          Made with care and unconditionally loved by customers
        </p>
        <h2 className="text-2xl px-4 py-2 mt-4 rounded-2xl bg-white text-black hover:bg-black hover:text-white transition-colors duration-300">
          Shop Now
        </h2>
      </div>
    </NavLink>
  );
};

export default Frdes;