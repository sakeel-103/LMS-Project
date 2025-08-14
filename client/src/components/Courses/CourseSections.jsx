import React from 'react';
import CourseCard from './CourseCard';

const CourseSections = ({ isLoading, filteredCourses, liveCourses, setSelectedCategory }) => {
    return (
        <>
            {/* Featured Courses Section */}
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Top Picks for You
                    </h2>
                </div>
                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full no-horizontal-scroll">
                        {[...Array(4)].map((_, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-5 animate-pulse shadow-sm w-full"
                            >
                                <div className="h-40 bg-gray-200 rounded-t-xl mb-4"></div>
                                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                            </div>
                        ))}
                    </div>
                ) : filteredCourses.length === 0 ? (
                    <div className="text-center text-gray-600 py-12">
                        <p className="text-lg">No courses found for this category.</p>
                        <button
                            onClick={() => setSelectedCategory('All')}
                            className="text-gray-600 border border-gray-100 rounded-lg px-4 py-1 text-sm font-medium hover:bg-gray-100 transition-all duration-200 shadow-sm"
                        >
                            View All Courses
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full no-horizontal-scroll">
                        {filteredCourses.map((course) => (
                            <CourseCard key={course.id} course={course} section="top-picks" />
                        ))}
                    </div>
                )}
            </div>

            {/* Live Classes Section */}
            <div className="mt-12">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Live Classes
                    </h2>
                </div>
                {liveCourses.length === 0 ? (
                    <div className="text-center text-gray-600 py-12">
                        <p className="text-lg">
                            No live classes available for this category.
                        </p>
                        <button
                            onClick={() => setSelectedCategory('All')}
                            className="text-gray-600 border border-gray-100 rounded-lg px-4 py-1 text-sm font-medium hover:bg-gray-100 transition-all duration-200 shadow-sm"
                        >
                            View All Courses
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full no-horizontal-scroll">
                        {liveCourses.map((course) => (
                            <CourseCard key={course.id} course={course} section="live-classes" />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default CourseSections;