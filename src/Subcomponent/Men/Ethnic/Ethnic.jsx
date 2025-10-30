
import React from "react";
import EthnicBanner from "./EthnicBanner";
import Firstcard from "./Firstcard";
import Footer from "../../../Components/Footer"; // adjust path if needed

const Coats = () => {
  return (
    <>
      {/* 🔹 Banner at top */}
      <EthnicBanner />

      {/* 🔹 Cards Section */}
      <h2 className="text-xl font-semibold mb-4 text-center">Men’s Coats Collection</h2>
      <Firstcard />

      {/* 🔹 Footer at bottom */}
      <Footer />
    </>
  );
};

export default Coats;
