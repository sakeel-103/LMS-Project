import React from 'react'
import { FiSave, FiBook, FiAward, FiClock, FiUser, FiEdit2 } from 'react-icons/fi';

const CourceForm = ({ handleSubmit, course, handleChange, categories, levels, clearCourse, isSubmitting, imageFile, handleImageChange }) => {

    return (
        <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Course Title */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 flex items-center">
                        <FiEdit2 className="mr-2 text-gray-500" /> Course Title *
                    </label>
                    <input
                        type="text"
                        name="title"
                        value={course.title}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
                        placeholder="e.g. Introduction to React"
                    />
                </div>

                {/* Category */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 flex items-center">
                        <FiBook className="mr-2 text-gray-500" /> Category *
                    </label>
                    <select
                        name="category"
                        value={course.category}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 appearance-none bg-white"
                    >
                        <option value="">Select a category</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                {/* Level */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 flex items-center">
                        <FiAward className="mr-2 text-gray-500" /> Level *
                    </label>
                    <select
                        name="level"
                        value={course.level}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 appearance-none bg-white"
                    >
                        <option value="">Select difficulty level</option>
                        {levels.map((level) => (
                            <option key={level} value={level}>{level}</option>
                        ))}
                    </select>
                </div>

                {/* Duration */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 flex items-center">
                        <FiClock className="mr-2 text-gray-500" /> Duration (hours) *
                    </label>
                    <input
                        type="number"
                        name="duration"
                        min="1"
                        value={course.duration}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="e.g. 10"
                    />
                </div>

                {/* Instructor */}
                <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center">
                        <FiUser className="mr-2 text-gray-500" /> Instructor Name *
                    </label>
                    <input
                        type="text"
                        name="instructor"
                        value={course.instructor}
                        onChange={handleChange}
                        disabled
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Instructor's full name"
                    />
                </div>

                {/* Description */}
                <div className="md:col-span-2 space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Course Description *</label>
                    <textarea
                        name="course_description"
                        value={course.course_description}
                        onChange={handleChange}
                        rows={6}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Describe what students will learn in this course..."
                    />
                </div>

                {/* Prerequisits */}
                <div className="md:col-span-2 space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Prerequisites</label>
                    <textarea
                        name="prerequisites"
                        value={course.prerequisites}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg
                        focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Comma( , ) separed values (optional)"
                    />
                </div>

                {/* Course Image Upload */}
                <div className="md:col-span-2 space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Course Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                    {imageFile && (
                        <div className="mt-2">
                            <img src={URL.createObjectURL(imageFile)} alt="Preview" className="h-32 rounded shadow" />
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-8 flex justify-end space-x-4 border-t pt-6">
                <button
                    type="button"
                    onClick={clearCourse}
                    className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                    Clear Form
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-teal-600 hover:bg-teal-800 text-white px-6 py-2 rounded-lg flex items-center transition-all shadow-md hover:shadow-lg"
                >
                    {isSubmitting ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Saving...
                        </>
                    ) : (
                        <>
                            <FiSave className="mr-2" /> Save Course
                        </>
                    )}
                </button>
            </div>
        </form>
    )
}

export default CourceForm