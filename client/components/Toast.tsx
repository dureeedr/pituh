import React, { useEffect } from 'react';
import { useCart } from '@/context/CartContext';

interface ToastProps {
  message: string;
  onClose: () => void;
}

export default function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-20 right-4 z-50 bg-red-700 text-white p-4 rounded-lg shadow-lg max-w-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium mb-1">Free Tasting Limit</p>
          <p className="text-xs">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="ml-3 text-white hover:text-gray-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export function useToast() {
  const { state, clearReplacementMessage } = useCart();
  const message = state.lastReplacementMessage;

  const closeToast = () => {
    clearReplacementMessage();
  };

  return {
    ToastComponent: message ? <Toast message={message} onClose={closeToast} /> : null
  };
}
