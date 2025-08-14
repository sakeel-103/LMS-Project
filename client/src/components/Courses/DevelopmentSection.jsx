import React from 'react';

const DevelopmentSection = () => {
    return (
        <div className="mb-16 mt-16">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Development/Data Science</h2>
                <a href="#" className="text-gray-600 border border-gray-300 rounded-full px-4 py-1 text-sm font-medium hover:bg-gray-100 transition-all duration-200">See All</a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <a href="/dvelopmentAndDS/javascriptPage" className="bg-green-100 text-green-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-green-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    JavaScript <span>→</span>
                </a>
                <a href="/DevelopmentAndDS/htmlPage" className="bg-blue-100 text-blue-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-blue-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    HTML <span>→</span>
                </a>
                <a href="/devlopmentAndDS/cssPage" className="bg-purple-100 text-purple-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-purple-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    CSS <span>→</span>
                </a>
                <a href="/DevelopmentAndDS/reactJsPage" className="bg-yellow-100 text-yellow-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-yellow-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    ReactJS <span>→</span>
                </a>
                <a href="/DevelopmentAndDS/nodeJsPage" className="bg-red-100 text-red-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-red-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Node.js <span>→</span>
                </a>
                <a href="/DevelopmentAndDS/djangoPage" className="bg-indigo-100 text-indigo-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-indigo-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Django <span>→</span>
                </a>
                <a href="/DevelopmentAndDS/frontendPage" className="bg-teal-100 text-teal-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-teal-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Frontend Develop... <span>→</span>
                </a>
                <a href="/dvelopmentAndDS/backendPage" className="bg-orange-100 text-orange-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-orange-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Backend Developm... <span>→</span>
                </a>
            </div>
        </div>
    );
};

export default DevelopmentSection;