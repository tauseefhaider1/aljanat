import React from "react";
import img28 from "../assets/img28.webp";
import img29 from "../assets/img29.webp";
import img30 from "../assets/img30.webp";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const Mainnncard = () => {
    const navigate = useNavigate(); // Initialize useNavigate

  const category = [
    { id: 1, img: img28, name: "Girls Ethnic", route: "/kids/ethnic"},
    { id: 2, img: img29, name: "Girls Western" , route: "/men/western"},
    // { id: 4, img: img30, name: "Coats and Jackets",route: "/men/" },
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

export default Mainnncard;
