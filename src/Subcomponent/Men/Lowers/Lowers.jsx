
import React from "react";
import LowerBanner from "./LowerBanner";
import Secondcards from "./Secondcards";
import Footer from "../../../Components/Footer"; // adjust path if needed

const Coats = () => {
  return (
    <>
      {/* 🔹 Banner at top */}
      <LowerBanner />

      {/* 🔹 Cards Section */}
      <h2 className="text-xl font-semibold mb-4 text-center">Men’s Coats Collection</h2>
      <Secondcards />

      {/* 🔹 Footer at bottom */}
      <Footer />
    </>
  );
};

export default Coats;
