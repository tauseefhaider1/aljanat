import React from 'react';
import { useNavigate } from 'react-router-dom';
import img79 from "../../../assets/img79.webp";
import img80 from "../../../assets/img80.webp";
import img81 from "../../../assets/img81.webp";
import img82 from "../../../assets/img82.webp";
import img83 from "../../../assets/img83.webp";
import img84 from "../../../assets/img84.webp";
import img85 from "../../../assets/img85.webp";
import img86 from "../../../assets/img86.webp";

import { IoBagAddOutline } from "react-icons/io5";

const Thirdcard = () => {
    const navigate = useNavigate();
    
    const products = [
      { 
        id: 7,
        slug: "red-black-party-dress",
        name: "Check Pattern Black Jacket",
        price: "Rs.4,999",
        oldPrice: "Rs.7,000",  
        frontImg: img79, 
        backImg: img80
      },
      { 
        id: 2, 
        slug: "black-dress-jacket-set",
        name: "Black Dress and Jacket 2pc", 
        price: "Rs.5,299", 
        oldPrice: "Rs.8,000", 
        frontImg: img81, 
        backImg: img82 
      },
      { 
        id: 3, 
        slug: "winter-nightwear-set",
        name: "Three Piece Winter Nightwear", 
        price: "Rs.4,499", 
        oldPrice: "Rs.7,500", 
        frontImg: img83, 
        backImg: img84 
      },
      { 
        id: 4, 
        slug: "maroon-coord-set",
        name: "Maroon Co-ord set 2 piece", 
        price: "Rs.5,999", 
        oldPrice: "Rs.9,000", 
        frontImg: img85, 
        backImg: img86
      },
    ];

    const handleCardClick = (productSlug) => {
        navigate(`/product/${productSlug}`);
    }

    const handleAddToCart = (e, productId) => {
        e.stopPropagation();
        console.log(`Add to cart: ${productId}`);
        // Add your cart logic here
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-6">
            {products.map((item) => (
                <div
                    key={item.id}
                    onClick={() => handleCardClick(item.slug)}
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
                                onClick={(e) => handleAddToCart(e, item.id)}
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

export default Thirdcard