// components/Shared/ErrorPage.jsx
import React from "react";
import { Link } from "react-router";
import { FaExclamationTriangle } from "react-icons/fa";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <FaExclamationTriangle className="text-7xl text-pink-500 animate-pulse" />
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-indigo-600">
          Oops! Something Went Wrong
        </h1>

        {/* Description */}
        <p className="text-gray-500 mb-6">
          The page you are looking for doesn’t exist, or an unexpected error has occurred.
          Please try again or go back to the homepage.
        </p>

        {/* Back Home Button */}
        <Link to="/">
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition">
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
