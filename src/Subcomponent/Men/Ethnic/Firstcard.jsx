import React from 'react';
import { useNavigate } from 'react-router-dom'; // 👈 ADD THIS
import img61 from "../../../assets/img61.webp";
import img62 from "../../../assets/img62.webp";
import img63 from "../../../assets/img63.webp";
import img64 from "../../../assets/img64.JPG";
import img65 from "../../../assets/img65.webp";
import img66 from "../../../assets/img66.JPG";
import img67 from "../../../assets/img67.webp";
import img68 from "../../../assets/img68.JPG";

import { IoBagAddOutline } from "react-icons/io5";

const Firstcard = () => {
    const navigate = useNavigate(); // 👈 ADD THIS
    
    const products = [
      { 
        id: 10, 
        slug: "Tajalli - 2 piece Shalwar Kameez", // 👈 ADD SLUG
        name: "Tajalli - 2 piece Shalwar Kameez", 
        price: "Rs.4,999", 
        oldPrice: "Rs.7,000", 
        frontImg: img61, 
        backImg: img62 
      },
      { 
        id: 11, 
        slug: "gulaab - 2 piece Shalwar Kameez", // 👈 ADD SLUG
        name: "gulaab - 2 piece Shalwar Kameez", 
        price: "Rs.5,299", 
        oldPrice: "Rs.8,000", 
        frontImg: img63, 
        backImg: img64 
      },
      { 
        id: 12, 
        slug: "Wajd - 2 piece Shalwar Kameez", // 👈 ADD SLUG
        name: "Wajd - 2 piece Shalwar Kameez", 
        price: "Rs.4,499", 
        oldPrice: "Rs.7,500", 
        frontImg: img65, 
        backImg: img66 
      },
      { 
        id: 13, 
        slug: "Wajd - 2 piece Shalwar", // 👈 ADD SLUG
        name: "Wajd - 2 piece Shalwar", 
        price: "Rs.5,999", 
        oldPrice: "Rs.9,000", 
        frontImg: img67, 
        backImg: img68
      },
    ];

    // 👇 ADD CLICK HANDLERS
    const handleCardClick = (productSlug) => {
        navigate(`/product/${productSlug}`);
    }

    const handleAddToCart = (e, productId) => {
        e.stopPropagation(); // Prevent card click when clicking add to cart
        console.log(`Add to cart: ${productId}`);
        // Add your cart logic here
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-6">
            {products.map((item) => (
                <div
                    key={item.id}
                    onClick={() => handleCardClick(item.slug)} // 👈 ADD ONCLICK HERE
                    className="group bg-white rounded-lg shadow-md hover:-translate-y-2 cursor-pointer overflow-hidden transition-transform duration-300"
                >
                    {/* Image Section */}
                    <div className="relative h-80 overflow-hidden">
                        {/* Sale / Sold out badge */}
                        <p
                            className={`z-50 absolute right-3 top-3 text-sm font-medium px-3 py-1 rounded-full shadow ${
                            item.stock === "soldout" ? "bg-gray-300 text-black" : "bg-white text-black"
                            }`}
                        >
                            {item.stock === "soldout" ? "Sold Out" : "Sale"}
                        </p>

                        {/* Front image */}
                        <img
                            src={item.frontImg}
                            alt="Front"
                            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                        />

                        {/* Back image */}
                        <img
                            src={item.backImg}
                            alt="Back"
                            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />

                        {/* Add to Cart button — only if NOT sold out */}
                        {item.stock !== "soldout" && (
                            <div 
                                onClick={(e) => handleAddToCart(e, item.id)} // 👈 ADD ONCLICK HERE
                                className="absolute bottom-3 right-3 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500"
                            >
                                <div className="group/icon flex items-center bg-white rounded-full shadow-sm cursor-pointer overflow-hidden transition-all duration-300">
                                    {/* Icon */}
                                    <div className="p-2 transition-transform duration-300 group-hover/icon:-translate-x-1">
                                        <IoBagAddOutline className="text-2xl text-gray-700 transition-colors duration-300 group-hover/icon:text-black" />
                                    </div>

                                    {/* Text */}
                                    <span className="text-sm text-gray-600 whitespace-nowrap opacity-0 max-w-0 transition-all duration-300 group-hover/icon:opacity-100 group-hover/icon:max-w-[100px] pr-3">
                                        Add to cart
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="p-4 text-center">
                        <p className="font-semibold text-gray-900">{item.name}</p>
                        <p className="text-gray-700">
                            {item.price}
                            <span className="line-through text-gray-400 ml-2">{item.oldPrice}</span>
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Firstcard