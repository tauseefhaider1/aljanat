import React from 'react'
import { useNavigate } from 'react-router-dom';
import img110 from "../../../assets/img110.webp";
import img111 from "../../../assets/img111.webp";
import img112 from "../../../assets/img112.webp";
import { IoBagAddOutline } from "react-icons/io5";

const Secondcards = () => {
    const navigate = useNavigate();
    
    const products = [
      { 
        id: 1, 
        slug: "elegant-maroon-coat", // 👈 ADDED SLUG
        name: "Red and Black Partty Long Dress", 
        price: "Rs.4,999", 
        oldPrice: "Rs.7,000", 
        frontImg: img110, 
        backImg: img110 
      },
      { 
        id: 2, 
        slug: "blue-denim-jacket", // 👈 ADDED SLUG
        name: "Black Dress and Jacket 2pc", 
        price: "Rs.5,299", 
        oldPrice: "Rs.8,000", 
        frontImg: img111, 
        backImg: img111 
      },
      { 
        id: 3, 
        slug: "winter-wool-sweater", // 👈 ADDED SLUG
        name: "Three Piece Winter Nightwear", 
        price: "Rs.4,499", 
        oldPrice: "Rs.7,500", 
        frontImg: img112, 
        backImg: img112 
      },
    ];

    const handleCardClick = (productSlug) => { // 👈 CHANGED PARAMETER TO productSlug
        navigate(`/product/${productSlug}`); // 👈 USE productSlug INSTEAD OF productId
    }

    const handleAddToCart = (e, productId) => {
        e.stopPropagation();
        console.log(`Add to cart: ${productId}`);
        // Add your add to cart logic here
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-6">
            {products.map((item) => (
                <div
                    key={item.id}
                    onClick={() => handleCardClick(item.slug)} // 👈 USE item.slug INSTEAD OF item.id
                    className="group bg-white rounded-lg shadow-md hover:-translate-y-2 cursor-pointer overflow-hidden transition-transform duration-300"
                >
                    {/* Image Section */}
                    <div className="relative h-80 overflow-hidden">
                        {/* Sale / Sold out badge */}
                        <p className={`z-50 absolute right-3 top-3 text-sm font-medium px-3 py-1 rounded-full shadow ${
                            item.stock === "soldout" ? "bg-gray-300 text-black" : "bg-white text-black"
                        }`}>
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
                                    <div className="p-2 transition-transform duration-300 group-hover/icon:-translate-x-1">
                                        <IoBagAddOutline className="text-2xl text-gray-700 transition-colors duration-300 group-hover/icon:text-black" />
                                    </div>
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

export default Secondcards