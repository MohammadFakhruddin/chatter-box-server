import React from "react";
import { useNavigate } from "react-router";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#5EEAD4] flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
        <h1 className="text-6xl font-bold text-black mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-black mb-2">
          Page Not Found
        </h2>
        <p className="text-gray-700 mb-6">
          The page you are looking for does not exist or has been moved.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-[#5EEAD4] text-black font-semibold px-6 py-2 rounded-lg hover:bg-teal-400 transition"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;
