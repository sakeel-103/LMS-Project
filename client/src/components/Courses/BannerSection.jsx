import React from 'react';
import banner from '../../assets/banner.jpg';

const BannerSection = ({ navigate }) => {
    return (
        <div className="mt-16 mb-8">
            <div
                className="relative bg-teal-600 text-white p-8 rounded-2xl shadow-2xl overflow-hidden bg-cover bg-center w-full"
                style={{
                    backgroundImage: `url(${banner})`,
                }}
            >
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 text-center">
                    <h2
                        className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight animate-[fadeInUp_0.6s_ease-out]"
                    >
                        Join Our Community of Learners
                    </h2>
                    <p
                        className="text-lg md:text-xl mb-6 max-w-md mx-auto font-light animate-[fadeInUp_0.6s_ease-out_0.2s] animate-delay-400"
                    >
                        Enroll in our courses and start your learning journey today!
                    </p>
                    <button
                        onClick={() => navigate('/cource')}
                        className="bg-white text-teal-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-md animate-[fadeInUp_0.6s_ease-out_0.4s]"
                    >
                        Explore Courses ➔
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BannerSection;