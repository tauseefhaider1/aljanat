import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import img5 from "../assets/img5.webp";
import img23 from "../assets/img23.webp";
import img24 from "../assets/img24.webp";

const Maincard = () => {
  const navigate = useNavigate(); // Initialize navigate

  const category = [
    { 
      id: 1, 
      img: img5, 
      name: "Western",
      route: "/women/western" // Add route for each category
    },
    { 
      id: 3, 
      img: img23, 
      name: "Ethnic",
      route: "/women/ethnic" // Add route for each category
    },
    { 
      id: 4, 
      img: img24, 
      name: "Coats and Jackets",
      route: "/women/coats" // Add route for each category
    },
  ];

  // Handle card click
  const handleCardClick = (route) => {
    navigate(route);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {category.map((item) => (
        <div
          className="card h-[600px] cursor-pointer overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
          key={item.id}
          onClick={() => handleCardClick(item.route)} // Add click handler
        >
          <div className="w-full h-[550px] aspect-[4/5] overflow-hidden">
            <img
              src={item.img}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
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

export default Maincard;