import React from 'react'
import coatsImg from "../../../assets/img78.webp"; // your image path

const Bagsbanner = () => {
  return (
    <>
       <div className="relative w-full h-[400px] overflow-hidden">
                  <img
                    src={coatsImg}
                    alt="Coats Banner"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-8 left-8 text-white">
                    <h1 className="text-4xl font-bold">Men’s Coats Collection</h1>
                  </div>
                </div>
    </>
  )
}

export default Bagsbanner