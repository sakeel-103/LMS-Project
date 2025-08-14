import React from 'react'

const SideBar = ({ courses, activeId, setActiveId }) => {
    return (
        <div className="bg-gray-100 h-screen p-4 border-r border-gray-200">
            <h1 className="text-xl font-bold text-gray-800 mb-6">Available Courses</h1>

            {courses?.length > 0 ? (
                <div className="flex flex-col space-y-2">
                    {courses.map(course => (
                        <button
                            key={course.id}
                            onClick={() => setActiveId(course.id)}
                            className={`px-4 py-3 rounded-lg text-left transition-colors duration-200
                                ${activeId === course.id
                                    ? 'bg-teal-100 text-blue-700 font-medium border-l-4 border-teal-500'
                                    : 'hover:bg-gray-100 text-gray-700'
                                }`}
                        >
                            <p className="font-medium">{course.title}</p>
                        </button>
                    ))}
                </div>
            ) : (
                <div className="text-gray-500 italic p-4 bg-gray-100 rounded-lg">
                    No courses available
                </div>
            )}
        </div>
    )
}

export default SideBar