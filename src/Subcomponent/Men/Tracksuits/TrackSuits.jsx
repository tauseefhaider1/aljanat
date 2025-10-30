import React from "react";
import TracksuitsBanner from "./TracksuitsBanner";
import Fourcard from "./Fourcard";
import Footer from "../../../Components/Footer";

const Tracksuits = () => {
  return (
    <>
      <TracksuitsBanner />
      <h2 className="text-xl font-semibold mb-4 text-center">Men's Tracksuits Collection</h2>
      <Fourcard />
      <Footer />
    </>
  );
};

export default Tracksuits;