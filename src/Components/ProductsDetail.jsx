// src/Components/ProductsDetail.jsx
import React, { useState } from 'react'
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import { useParams } from 'react-router-dom';
import { products } from './ProductsData';
import Footer from './Footer';
import { useCart } from '../Components/CartContext';
import AddToCartButton from './AddToCartButton';

const ProductsDetail = () => {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);
  
  console.log('Products import:', products);
  console.log('Type of products:', typeof products);
  console.log('Is array?', Array.isArray(products));
  
  // Check if products array exists and has items
  if (!products || !Array.isArray(products)) {
    return <div className="text-center py-8">Products data not available!</div>;
  }
  
  const product = products.find(p => p.slug === slug);
  
  if (!product) {
    return <div className="text-center py-8">Product not found!</div>;
  }

  // IMPROVED: Better price parsing function
  const parsePrice = (priceString) => {
    if (!priceString) {
      console.log('❌ No price string provided');
      return 0;
    }
    
    console.log('💰 Original price string:', priceString);
    console.log('📝 Type of price string:', typeof priceString);
    
    // If it's already a number, return it
    if (typeof priceString === 'number') {
      console.log('✅ Already a number:', priceString);
      return priceString;
    }
    
    // Remove ALL non-numeric characters except dots
    const cleanedPrice = priceString.toString()
      .replace(/[^\d.]/g, '') // Keep only numbers and dots
      .replace(/,/g, ''); // Remove commas
    
    console.log('🧹 Cleaned price string:', cleanedPrice);
    
    // Parse to float
    const price = parseFloat(cleanedPrice);
    console.log('🔢 Parsed price:', price);
    
    if (isNaN(price)) {
      console.log('❌ Failed to parse price, returning 0');
      return 0;
    }
    
    console.log('✅ Final price:', price);
    return price;
  };

  // Create cart product with proper price
  const cartProduct = {
    id: product.id || product.slug,
    name: product.title,
    price: parsePrice(product.currentPrice || product.price), // Try multiple price fields
    brand: product.brand,
    category: product.tag || 'General',
    description: product.description,
    image: product.images?.[0] || '/placeholder-image.jpg',
    slug: product.slug
  };

  console.log('🛒 Cart product ready:', cartProduct);

  // Handle add to cart with success message
  const handleAddToCart = () => {
    addToCart(cartProduct);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  // Calculate width classes based on image count
  const leftSectionWidth = product.images?.length <= 4 ? 'w-full lg:w-[70%]' : 'w-full lg:w-[60%]';
  const rightSectionWidth = product.images?.length <= 4 ? 'w-full lg:w-[30%]' : 'w-full lg:w-[40%]';

  return (
    <>
      <div className="main flex flex-col lg:flex-row w-full max-w-7xl mx-auto p-4">
        {/* Left Section - Images */}
        <div className={`left-section ${leftSectionWidth} mb-8 lg:mb-0`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {product.images?.map((image, index) => (
              <img 
                key={index}
                src={image} 
                className='w-full h-64 md:h-80 object-cover rounded-lg' 
                alt={`${product.title} view ${index + 1}`} 
              />
            ))}
          </div>
        </div>
        
        {/* Right Section */}
        <div className={`right-section ${rightSectionWidth} lg:pl-8 lg:sticky lg:top-4 lg:self-start`}>
          <h1 className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
            {product.title}
          </h1>
          
          <div className="mb-6">
            <p className="text-2xl font-medium text-gray-900">
              {product.currentPrice}
            </p>
            <p className="text-sm text-gray-500 mt-1">{product.tag}</p>
          </div>
          
          <div className="border-t border-gray-300 my-6"></div>
          
          <div className="mb-6">
            <h2 className="text-2xl font-light text-gray-900">{product.brand}</h2>
          </div>
          
          {/* Success Message */}
          {addedToCart && (
            <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
              ✅ Added to cart successfully!
            </div>
          )}
          
          <div className="space-y-4 mb-8">
            <button className="w-full bg-black text-white py-4 text-lg font-medium rounded-none hover:bg-gray-800 transition-colors">
              Buy it now
            </button>
            
            {/* Use custom button to handle success message */}
            <button 
              onClick={handleAddToCart}
              className="w-full py-4 text-lg font-medium rounded-none border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <MdOutlineShoppingCartCheckout className="text-xl" />
              Add to Cart
            </button>
            
            {/* Or keep using AddToCartButton but pass the onAdd callback */}
            {/* <AddToCartButton 
              product={cartProduct}
              onAdd={() => setAddedToCart(true)}
              className="w-full py-4 text-lg font-medium rounded-none border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-colors flex items-center justify-center gap-2"
            /> */}
          </div>
          
          <div className="border-t border-gray-300 pt-6">
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Debug info - remove in production */}
          <div className="mt-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 text-sm">
            <strong>Debug Info:</strong><br />
            Original Price: {product.currentPrice}<br />
            Parsed Price: ${cartProduct.price}<br />
            Product ID: {cartProduct.id}<br />
            Price Type: {typeof product.currentPrice}
          </div>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default ProductsDetail;