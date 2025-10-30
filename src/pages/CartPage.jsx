// src/Components/CartPage.jsx
import React from 'react';
import { useCart } from '../Components/CartContext';
import { Link } from 'react-router-dom';
import Footer from '../Components/Footer';

const CartPage = () => {
  const { items, removeFromCart, updateQuantity, getCartTotalPrice, clearCart } = useCart();

  // FIXED: Add checkout functionality
  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    
    // Here you would integrate with your payment system
    // For now, show a confirmation message
    alert(`Proceeding to checkout with ${items.length} items. Total: ₹${getCartTotalPrice().toLocaleString('en-IN', { maximumFractionDigits: 2 })}`);
    
    // In a real app, you would:
    // 1. Redirect to checkout page
    // 2. Integrate with Stripe/PayPal
    // 3. Process payment
    console.log('Checkout items:', items);
  };

  if (items.length === 0) {
    return (
      <>
        <div className="max-w-4xl mx-auto p-6 text-center min-h-screen">
          <h1 className="text-3xl font-bold mb-4">Your Shopping Cart</h1>
          <p className="text-gray-600 mb-6">Your cart is empty</p>
          <Link 
            to="/" 
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 inline-block"
          >
            Continue Shopping
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="max-w-6xl mx-auto p-6 min-h-screen">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Your Cart</h1>
          <button 
            onClick={clearCart}
            className="text-red-600 hover:text-red-700 border border-red-600 px-4 py-2 rounded hover:bg-red-50"
          >
            Clear Cart
          </button>
        </div>

        <div className="space-y-4 mb-8">
          {items.map(item => (
            <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg bg-white shadow-sm">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
                onError={(e) => {
                  e.target.src = '/placeholder-image.jpg';
                }}
              />
              
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-600">{item.brand}</p>
                {/* FIXED: Changed $ to ₹ with proper formatting */}
                <p className="text-blue-600 font-semibold">
                  ₹{item.price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                >
                  -
                </button>
                <span className="w-8 text-center font-medium">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                {/* FIXED: Changed $ to ₹ with proper formatting */}
                <p className="font-semibold text-lg">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </p>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 text-sm mt-1"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-gray-50 rounded-lg border">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-semibold">Total:</span>
            {/* FIXED: Changed $ to ₹ with proper formatting */}
            <span className="text-2xl font-bold text-blue-600">
              ₹{getCartTotalPrice().toLocaleString('en-IN', { maximumFractionDigits: 2 })}
            </span>
          </div>
          
          {/* Order Summary */}
          <div className="mb-4 p-4 bg-white rounded border">
            <h3 className="font-semibold mb-2">Order Summary:</h3>
            {items.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} x {item.quantity}</span>
                {/* FIXED: Changed $ to ₹ with proper formatting */}
                <span>₹{(item.price * item.quantity).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
              </div>
            ))}
          </div>
          
          <div className="flex gap-4">
            <Link 
              to="/" 
              className="flex-1 text-center border border-blue-600 text-blue-600 py-3 rounded-md hover:bg-blue-50 font-medium"
            >
              Continue Shopping
            </Link>
            <button 
              onClick={handleCheckout}
              className="flex-1 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 font-medium"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>

        {/* Debug info - remove in production */}
        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <h3 className="font-semibold mb-2">Debug Information:</h3>
          <pre className="text-xs">{JSON.stringify(items, null, 2)}</pre>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CartPage;