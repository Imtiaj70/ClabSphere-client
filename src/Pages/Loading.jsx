// components/Shared/Loading.js
import React from "react";

const Loading = ({ message = "Loading..." }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="flex flex-col items-center">
        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin shadow-lg mb-4"></div>

        {/* Loading Text */}
        <p className="text-gray-700 font-medium text-lg tracking-wide">
          {message}
        </p>
      </div>
    </div>
  );
};

export default Loading;
