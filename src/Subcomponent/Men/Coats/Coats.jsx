import React from "react";
import CoatsBanner from "./CoatsBanner";
import Thirdcard from "./Thirdcard";
import Footer from "../../../Components/Footer"; // adjust path if needed

const Coats = () => {
  return (
    <>
      {/* 🔹 Banner at top */}
      <CoatsBanner />

      {/* 🔹 Cards Section */}
      <h2 className="text-xl font-semibold mb-4 text-center">Men’s Coats Collection</h2>
      <Thirdcard />

      {/* 🔹 Footer at bottom */}
      <Footer />
    </>
  );
};

export default Coats;
