import React from "react";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
    const navigate = useNavigate();

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 px-6">
            <div className="bg-white shadow-lg rounded-xl p-10 max-w-xl text-center">
                <h1 className="text-4xl font-bold text-red-600 mb-4">404 - Page Not Found</h1>
                <p className="text-gray-700 text-lg mb-6">
                    Sorry, the page you're looking for doesn't exist or has been moved.
                </p>
                <button
                    onClick={() => navigate("/")}
                    className="bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-6 rounded-lg transition duration-300"
                >
                    Go to Home Page
                </button>
            </div>
        </div>
    );
};

export default ErrorPage;
