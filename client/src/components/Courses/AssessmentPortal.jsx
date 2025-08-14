import React from 'react';

const AssessmentPortal = ({ navigate }) => {
    return (
        <section className="bg-teal-100 py-10">
            <div className="container mx-auto text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Ready to Test Your Knowledge?
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                    Dive into our interactive assessment portal and challenge yourself!
                </p>
                <button
                    onClick={() => navigate('/student/assesment')}
                    className="bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors"
                >
                    Start Assessment
                </button>
            </div>
        </section>
    );
};

export default AssessmentPortal;