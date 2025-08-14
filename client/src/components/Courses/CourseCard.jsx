import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CourseCard = ({ course }) => {
    const navigate = useNavigate();

    const [showDetails, setShowDetails] = useState(false);

    // Helper for material icons
    const MaterialIcon = ({ type }) => {
        if (type === 'videos') return (
            <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
        );
        if (type === 'pdfs') return (
            <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
        );
        if (type === 'presentations' || type === 'docs') return (
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        );
        return null;
    };

    return (
        <div
            className="relative bg-white text-gray-800 rounded-xl shadow-sm transform hover:-translate-y-1 transition-all duration-300 ease-in-out hover:shadow-md border border-gray-100 w-full"
            role="article"
            aria-labelledby={`course-title-${course.id}`}
        >
            <div
                className="h-40 rounded-t-xl overflow-hidden relative bg-teal-600"
                style={course.image_url ? {
                    backgroundImage: `url(${course.image_url})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                } : {}}
            >
                <div className="absolute inset-0 bg-opacity-40 z-0" />
                <span className='bg-teal-600 text-white font-bold p-2 rounded-br-2xl'>{course?.category}</span>
                {course.materialsCount && (
                    <div className="absolute top-0 right-0 bg-white rounded-bl-2xl p-1 shadow-sm flex gap-2 z-20">
                        {Object.entries(course.materialsCount).map(([type, count]) => count > 0 && (
                            <div key={type} className="flex items-center space-x-1">
                                <MaterialIcon type={type} />
                                <span className="text-xs font-medium text-gray-700">{count}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="p-5 space-y-3">
                <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-600">{course.title}</span>
                    <span className="text-sm text-yellow-400 font-semibold">
                        ★ {course.rating}
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">{course.level}</p>
                    {course.duration && (
                        <p className="text-xs font-medium bg-indigo-100 text-indigo-800 px-2 py-1 rounded">
                            {course.duration} hours
                        </p>
                    )}
                </div>

                {course.schedule && course.schedule.sessions && (
                    <div className="flex items-center text-sm text-gray-600">
                        <svg
                            className="w-4 h-4 mr-1 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                        <span>{course.schedule.sessions}</span>
                    </div>
                )}

                {course.instructor && (
                    <div className="flex items-center text-sm text-gray-600">
                        <svg
                            className="w-4 h-4 mr-1 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                        </svg>
                        <span>{course.instructor}</span>
                    </div>
                )}

                {/* Prerequisites summary and details */}
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-700 font-medium">Prerequisites:</span>
                        {course?.prerequisites && (
                            <button
                                onClick={() => setShowDetails(!showDetails)}
                                className="text-indigo-600 text-xs flex items-center hover:underline focus:outline-none"
                                aria-expanded={showDetails}
                                aria-controls={`prerequisites-${course.id}`}
                            >
                                {showDetails ? 'Hide All' : 'Show All'}
                                <svg
                                    className={`w-4 h-4 ml-1 transform ${showDetails ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>
                        )}
                    </div>
                    {showDetails && (
                        <ul className="list-disc pl-5 space-y-1 mt-1">
                            {course?.prerequisites?.split(',').map((prerequisite, index) => (
                                <li key={index} className="text-gray-600">
                                    {prerequisite.trim()}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <button
                    onClick={() => navigate(`/student/explore-cource/${course?.id}`)}
                    aria-label={`Enroll in ${course.title}`}
                    className='bg-teal-600 hover:bg-teal-800 text-white px-4 py-2 rounded-lg w-full transition-colors duration-200 shadow-md hover:shadow-lg'
                >
                    Explore Course
                </button>
            </div>
        </div >
    );
};

export default CourseCard;