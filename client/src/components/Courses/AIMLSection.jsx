import React from 'react';

const AIMLSection = () => {
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">AI, ML & Data Science</h2>
                <a href="#" className="text-gray-600 border border-gray-300 rounded-full px-4 py-1 text-sm font-medium hover:bg-gray-100 transition-all duration-200">See All</a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <a href="/AIMLDS/MachineLearningPage" className="bg-green-100 text-green-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-green-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Machine Learning <span>→</span>
                </a>
                <a href="/AIMLDS/DataSciencePage"
                    className="bg-blue-100 text-blue-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-blue-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Data Science <span>→</span>
                </a>
                <a href="/AIMLDS/DataAnalysisPage" className="bg-purple-100 text-purple-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-purple-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Data Analysis <span>→</span>
                </a>
                <a href="../AIMLDS/DataVisualizationPage" className="bg-yellow-100 text-yellow-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-yellow-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Data Visualization <span>→</span>
                </a>
                <a href="../AIMLDS/DeepLearningPage" className="bg-red-100 text-red-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-red-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Deep Learning <span>→</span>
                </a>
                <a href="../AIMLDS/NaturalLanguagePage" className="bg-indigo-100 text-indigo-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-indigo-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Natural Language (NLP) <span>→</span>
                </a>
                <a href="/ALMLDS/ComputerVissionPage" className="bg-teal-100 text-teal-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-teal-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Computer Vission <span>→</span>
                </a>
                <a href="/AIMLDS/ArtificialInteligencePage" className="bg-orange-100 text-orange-800 py-3 px-6 rounded-lg flex justify-between items-center hover:bg-orange-50 hover:scale-105 transition-all duration-300 ease-in-out">
                    Artificial Intelligence (AI) <span>→</span>
                </a>
            </div>
        </div>
    );
};

export default AIMLSection;