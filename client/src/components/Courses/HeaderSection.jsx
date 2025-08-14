import React from 'react';
import banner2 from '../../assets/banner2.webp';

const HeaderSection = ({ currentTagline, taglines }) => {
    return (
        <div className="py-12 px-4 sm:px-6 text-center relative shadow-sm bg-white no-horizontal-scroll"
            style={{
                backgroundImage: `url(${banner2})`,
            }}
        >
            <div className="relative max-w-7xl mx-auto w-full">
                <div className="absolute -top-20 -left-20 w-40 h-40 bg-purple-400 rounded-full filter blur-3xl opacity-20"></div>
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-indigo-400 rounded-full filter blur-3xl opacity-20"></div>
                <div className="flex flex-col items-center gap-6">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                        <span className="text-white">
                            Discover TrackAdemy Courses
                        </span>
                    </h1>
                </div>
                <p className="text-sm sm:text-md mt-3 text-white max-w-2xl mx-auto transition-opacity duration-1000">
                    {taglines[currentTagline]}
                </p>
            </div>
        </div>
    );
};

export default HeaderSection;