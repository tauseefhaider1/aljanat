import React from "react";
import { NavLink } from "react-router-dom"; // Import NavLink
import img31 from "../assets/img31.webp";
import img32 from "../assets/img32.webp";

const Frrrdes = () => {
  return (
    <NavLink to="/kids" className="relative cursor-pointer block no-underline">
      <div className="flex w-full">
        <img
          src={img31}
          alt="Kids collection"
          className="w-1/2 h-[542px] object-cover"
        />
        <img
          src={img32}
          alt="Kids fashion"
          className="w-1/2 h-[542px] object-cover"
        />
      </div>

      {/* Text container */}
      <div className="absolute inset-0 flex flex-col p-2.5 bottom-12 items-center justify-center text-end text-white">
        <h1 className="text-5xl font-bold">KIDS</h1>
        <p className="text-lg mt-4">
          Made with care and unconditionally loved by customers
        </p>
        <h2 className="text-2xl px-4 py-3 mt-4 rounded-2xl bg-white text-black hover:bg-black hover:text-white transition-colors duration-300">
          Shop Now
        </h2>
      </div>
    </NavLink>
  );
};

export default Frrrdes;