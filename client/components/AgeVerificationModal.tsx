import React, { useState, useEffect } from 'react';

interface AgeVerificationModalProps {
  isOpen: boolean;
  onVerify: (isOfAge: boolean) => void;
}

export default function AgeVerificationModal({ isOpen, onVerify }: AgeVerificationModalProps) {
  const [showUnderageMessage, setShowUnderageMessage] = useState(false);

  if (!isOpen) return null;

  const handleYes = () => {
    onVerify(true);
  };

  const handleNo = () => {
    setShowUnderageMessage(true);
  };

  const handleCloseUnderage = () => {
    setShowUnderageMessage(false);
    onVerify(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90">
      <div className="bg-white max-w-md w-full mx-4 p-8 text-center">
        {!showUnderageMessage ? (
          <>
            {/* Logo */}
            <div className="mb-6">
              <div className="bg-black text-white text-2xl font-bold py-4 px-8 inline-block">
                VINE.
              </div>
            </div>

            {/* Age requirement text */}
            <p className="text-sm text-gray-700 mb-6 leading-relaxed">
              As a retailer of wine, spirits and beer, we require all shoppers to be at least 21 years of age.
            </p>

            {/* Main question */}
            <h2 className="text-3xl font-bold text-black mb-8">
              ARE YOU 18+?
            </h2>

            {/* Buttons */}
            <div className="flex gap-4 justify-center mb-6">
              <button
                onClick={handleNo}
                className="bg-gray-500 text-white px-8 py-3 text-lg font-medium hover:bg-gray-600 transition-colors"
              >
                No
              </button>
              <button
                onClick={handleYes}
                className="bg-black text-white px-8 py-3 text-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Yes
              </button>
            </div>

            {/* Legal text */}
            <p className="text-sm text-gray-600 mb-4">
              You must be of legal drinking age to enter, use this site.
            </p>

            {/* Copyright */}
            <p className="text-xs text-gray-500">
              © 2018 Vine.
            </p>
          </>
        ) : (
          <>
            {/* Logo */}
            <div className="mb-6">
              <div className="bg-black text-white text-2xl font-bold py-4 px-8 inline-block">
                VINE.
              </div>
            </div>

            {/* Underage message */}
            <h2 className="text-2xl font-bold text-red-600 mb-6">
              Sorry, our products are only for 18+
            </h2>

            <p className="text-sm text-gray-700 mb-8">
              You must be 18 years or older to access this website.
            </p>

            {/* Close button */}
            <button
              onClick={handleCloseUnderage}
              className="bg-gray-500 text-white px-8 py-3 text-lg font-medium hover:bg-gray-600 transition-colors"
            >
              Close
            </button>
          </>
        )}
      </div>
    </div>
  );
}
