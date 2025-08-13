'use client';
import React, { useState } from 'react';

const Technology = () => {
  const [showItem, setShowItem] = useState(false);

  const handleClick = () => {
    setShowItem(true); // toggles item display on click
  };

  return (
    <div className="flex flex-col items-center p-6">
      <button
        onClick={handleClick}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-300"
      >
        Show Item
      </button>

      {showItem && (
        <div className="mt-6 p-4 w-full max-w-md bg-white rounded-xl shadow-lg border text-center">
          <h2 className="text-lg font-semibold mb-2">🧁 Chocolate Muffin</h2>
          <p className="text-gray-600">A delicious treat with cocoa and chocolate chips.</p>
        </div>
      )}
    </div>
  );
};

export default Technology;