import React from 'react';
import { useNavigate } from 'react-router-dom';
import { RawImg } from '@/components';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/Toast';

export default function ShoppingCart() {
  const { state, removeItem, updateQuantity, toggleCart, closeCart } = useCart();
  const { ToastComponent } = useToast();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div>
      {ToastComponent}
      
      {/* Cart Toggle Button */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={toggleCart}
          className="flex items-center justify-center w-16 h-16 rounded-full text-white bg-black/80 hover:bg-black transition-colors duration-300"
        >
          <RawImg
            image="https://cdn.prod.website-files.com/5f88225b697f3c2ab623b070/5f88225b697f3cd61723b14e_5f511047bd85af4421e483d4_bag.svg"
            css={{ width: "20px" }}
            alt="Cart"
          />
          {state.totalItems > 0 && (
            <span className="ml-1 text-sm font-medium">{state.totalItems}</span>
          )}
        </button>
      </div>

      {/* Cart Overlay */}
      {state.isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={closeCart}
          />
          
          {/* Cart Panel */}
          <div className="ml-auto w-full max-w-md bg-black text-white shadow-xl relative flex flex-col h-full">
            {/* Cart Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-600">
              <h2 className="text-xl font-light uppercase tracking-wider">Shopping Cart</h2>
              <button
                onClick={closeCart}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {state.items.length === 0 ? (
                <div className="text-center text-gray-400 mt-8">
                  <p>Your cart is empty</p>
                  <p className="text-sm mt-2">Add some wines to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {state.items.map((item) => (
                    <div key={`cart-item-${item.id}`} className="flex items-start space-x-4 border-b border-gray-700 pb-4">
                      <div className="w-16 h-20 flex-shrink-0">
                        <RawImg
                          image={item.image}
                          css={{ 
                            width: "100%", 
                            height: "100%", 
                            objectFit: "cover"
                          }}
                          alt={item.name}
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-white truncate">
                          {item.name}
                        </h3>
                        <p className="text-red-700 text-sm font-medium">
                          FREE
                        </p>
                        {item.option && (
                          <p className="text-xs text-gray-400">{item.option}</p>
                        )}
                        
                        <div className="flex items-center mt-2 space-x-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full border border-gray-600 flex items-center justify-center text-xs hover:bg-gray-700 transition-colors"
                          >
                            -
                          </button>
                          <span className="text-sm font-medium w-8 text-center">
                            {item.quantity}
                          </span>
                          <span className="text-xs text-gray-400">
                            (Max: 1)
                          </span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Footer */}
            {state.items.length > 0 && (
              <div className="border-t border-gray-600 p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium">Total:</span>
                  <span className="text-xl font-bold text-red-700">
                    FREE
                  </span>
                </div>
                
                <button
                  onClick={handleCheckout}
                  className="w-full bg-red-700 text-white py-3 px-4 uppercase font-medium tracking-wider hover:bg-red-800 transition-colors duration-300"
                >
                  Checkout
                </button>
                
                <button 
                  onClick={closeCart}
                  className="w-full border border-gray-600 text-white py-3 px-4 uppercase font-medium tracking-wider hover:bg-gray-700 transition-colors duration-300"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
