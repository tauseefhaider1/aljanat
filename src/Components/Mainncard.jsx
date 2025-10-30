import React from "react";import { useNavigate } from "react-router-dom"; // Import useNavigate

import img25 from "../assets/img25.webp";
import img26 from "../assets/img26.webp";
import img27 from "../assets/img27.webp";

const Mainncard = () => {
    const navigate = useNavigate(); // Initialize useNavigate

  const category = [
    { id: 1, img: img25, name: "Ethnic",      route: "/men/coats" // Add route for each category
 },
//     { id: 2, img: img25, name: "Ethnic",      route: "/men/tracksuits" // Add route for each category
//  },
    { id: 2, img: img26, name: "Coats",      route: "/men/lowers" // Add route for each category
 },
    { id: 3, img: img27, name: "Tracksuits",      route: "/men/ethnic" // Add route for each category
 },
  ];
 const handleCardClick = (route) => {
    navigate(route);
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {category.map((item) => (
        <div
          className="card h-[600px] cursor-pointer overflow-hidden transform transition-all duration-300 hover:-translate-y-2"
          key={item.id}
                    onClick={() => handleCardClick(item.route)} // Add click handler

        >
          <div className="w-full h-[550px] aspect-[4/5] overflow-hidden">
            <img
              src={item.img}
              className="w-full h-full object-cover"
              alt={item.name}
            />
          </div>
          <div className="p-2 bg-white">
            <p className="text-lg font-medium">{item.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Mainncard;
