import React from "react";
import video1 from "../assets/video1.mp4";
import Navbar from "../Components/Navbar"; // ✅ Add your navbar
import Spinner from "./Spinner";
import Frdes from "./Frdes";
import Maincard from "./Maincard";
import Frrdes from "./Frrdes";
import Mainncard from "./Mainncard";
import Frrrdes from "./Frrrdes";
import Mainnncard from "./Mainnncard";
import Footer from "./Footer";

const Mainpage = () => {
  return (
    <>
      {/* ✅ Navbar (always visible at top) */}
      {/* <Navbar /> */}

      {/* ✅ Hero video section */}
      <section className="w-full h-screen overflow-hidden relative">
        <video
          src={video1}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        ></video>
        {/* Optional overlay for darkening video */}
        {/* <div className="absolute inset-0 bg-black/20"></div> */}
      </section>

      {/* ✅ Spinner (if this is part of intro animation or loading effect) */}
      <Spinner />

      {/* ✅ Sections */}
      <section className="max-w-[1300px] mx-auto px-4">
        {/* 🔸 Section 1 */}
        <Frdes />
        <div className="text-center my-8">
          <h1 className="text-3xl font-bold">Shop By Collection</h1>
        </div>
        <Maincard />

        {/* 🔸 Section 2 */}
        <Frrdes />
        <div className="text-center my-8">
          <h1 className="text-3xl font-bold">Shop By Collection</h1>
        </div>
        <Mainncard />

        {/* 🔸 Section 3 */}
        <Frrrdes />
        <div className="text-center my-8">
          <h1 className="text-3xl font-bold">Shop By Collection</h1>
        </div>
        <Mainnncard />
      </section>

      {/* ✅ Footer */}
      <Footer />
    </>
  );
};

export default Mainpage;
