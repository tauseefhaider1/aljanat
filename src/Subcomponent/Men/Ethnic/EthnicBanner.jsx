import React from "react";
import coatsImg from "../../../assets/img60.webp"; // your image path

const EthnicBanner = () => {
  return (
    <div className="relative w-full h-[400px] overflow-hidden">
      <img
        src={coatsImg}
        alt="Coats Banner"
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-8 left-8 text-white">
        <p className="">Introducing</p>
        <h1 className="text-6xl font-bold">Ethnic</h1>
      </div>
    </div>
  );
};

export default EthnicBanner;
