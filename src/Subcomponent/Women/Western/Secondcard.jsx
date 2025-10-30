import React from 'react'
import { useNavigate } from 'react-router-dom'
import { IoBagAddOutline } from "react-icons/io5";
import img7 from "../../../assets/img7.webp";
import img8 from "../../../assets/img8.webp";
import img9 from "../../../assets/img9.webp";
import img10 from "../../../assets/img10.webp";
import img11 from "../../../assets/img11.webp";
import img12 from "../../../assets/img12.webp";
import img13 from "../../../assets/img13.webp";
import img14 from "../../../assets/img14.webp";
import img15 from "../../../assets/img15.webp";
import img16 from "../../../assets/img16.webp";
import img17 from "../../../assets/img17.webp";
import img18 from "../../../assets/img18.webp";
import img19 from "../../../assets/img19.webp";
import img20 from "../../../assets/img20.webp";
import img21 from "../../../assets/img21.webp";
import img22 from "../../../assets/img22.webp";
import img221 from "../../../assets/img221.webp";
import img222 from "../../../assets/img222.webp";
import img223 from "../../../assets/img223.webp";
import img224 from "../../../assets/img224.webp";
import Footer from "../../../Components/Footer"; // 👈 ADD FOOTER

const Secondcard = () => {
    const navigate = useNavigate();
    
    const products = [
        { 
            id: 30, 
            name: "Red & Black Party Long Dress", 
            price: "Rs.4,999", 
            oldPrice: "Rs.7,000", 
            slug: "Red & Black Party Long Dress",
            frontImg: img7, 
            backImg: img9,
            stock: "instock"
        },
        { 
            id: 31, 
            name: "Black Dress & Jacket 2pc", 
            price: "Rs.5,299", 
            oldPrice: "Rs.8,000", 
            slug: "Black Dress & Jacket 2pc",
            frontImg: img8, 
            backImg: img10,
            stock: "instock"
        },
        { 
            id: 32, 
            name: "3-Piece Luxe Winter Knitwear Co-ord Set Pink", 
            price: "Rs.4,499", 
            oldPrice: "Rs.7,500", 
            slug: "3-Piece Luxe Winter Knitwear Co-ord Set Pink",
            frontImg: img11, 
            backImg: img12,
            stock: "instock"
        },
        { 
            id: 33, 
            name: "Maroon Co-ord Set 2 piece - Boxed Pattern", 
            price: "Rs.5,999", 
            oldPrice: "Rs.9,000", 
            slug: "Maroon Co-ord Set 2 piece - Boxed Pattern",
            frontImg: img13, 
            backImg: img14,
            stock: "instock"
        },
     
    ];

    // 👇 CLICK HANDLERS - SIMPLIFIED LIKE WOMENCARD
    const handleCardClick = (productSlug) => {
        navigate(`/product/${productSlug}`);
    }

    const handleAddToCart = (e, productId) => {
        e.stopPropagation(); // Prevent card click when clicking add to cart
        console.log(`Add to cart: ${productId}`);
        // Add your cart logic here
    }

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-6">
                {products.map((item) => (
                    <div
                        key={item.id}
                        onClick={() => handleCardClick(item.slug)} // 👈 SIMPLIFIED LIKE WOMENCARD
                        className="group bg-white rounded-lg shadow-md hover:-translate-y-2 cursor-pointer overflow-hidden transition-transform duration-300"
                    >
                        {/* Image Section */}
                        <div className="relative h-80 overflow-hidden">
                            {/* Sale / Sold out badge - EXACTLY LIKE WOMENCARD */}
                            <p
                                className={`z-50 absolute right-3 top-3 text-sm font-medium px-3 py-1 rounded-full shadow ${
                                    item.stock === "soldout"
                                        ? "bg-gray-300 text-black"
                                        : "bg-white text-black"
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

                            {/* Add to Cart button — only if NOT sold out - EXACTLY LIKE WOMENCARD */}
                            {item.stock !== "soldout" && (
                                <div 
                                    onClick={(e) => handleAddToCart(e, item.id)} // 👈 SIMPLIFIED LIKE WOMENCARD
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

                        {/* Product Info - EXACTLY LIKE WOMENCARD */}
                        <div className="p-4 text-center">
                            <p className="font-semibold text-gray-900">{item.name}</p>
                            <p className="text-gray-700">
                                {item.price}
                                <span className="line-through text-gray-400 ml-2">
                                    {item.oldPrice}
                                </span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* <Footer /> 👈 ADDED FOOTER LIKE WOMENCARD */}
        </>
    ) 
}

export default Secondcard