import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Loading from "../../components/Loading";
import { FaStar, FaRegStar, FaChalkboardTeacher, FaLevelUpAlt } from "react-icons/fa";
import { IoMdPricetag } from "react-icons/io";

const PopularCourses = () => {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    const fetchCourses = async () => {
        try {
            const response = await axios.get("/api/v1/course_class/courses/");
            setCourses(response.data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load courses");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const togglePopular = async (courseId, currentAccess) => {
        setIsUpdating(courseId);
        try {
            const newAccess = !currentAccess
            const formData = new FormData();
            formData.append('isPopular', newAccess);

            const res = await axios.patch(
                `/api/v1/course_class/courses/${courseId}/`,
                formData
            );

            if (res.status === 200) {
                toast.success(
                    res.data.isPopular
                        ? "Course marked as popular!"
                        : "Course removed from popular list"
                );
                setCourses(prev => prev.map(c =>
                    c.id === courseId ? { ...res?.data } : c
                ));
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.detail || "Failed to update course status");
        } finally {
            setIsUpdating(null);
        }
    };

    // Filter courses based on search term and selected category
    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    // Get unique categories for filter dropdown
    const categories = ["all", ...new Set(courses.map(course => course.category))];

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="bg-teal-600 px-6 py-8 justify-center items-center text-center rounded-lg mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Popular Course Management
                    </h1>
                    <p className="text-gray-200">
                        Select which courses to feature as popular on the homepage
                    </p>
                </div>

                {/* Search and Filter Section */}
                <div className="mb-8 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-grow">
                        <input
                            type="text"
                            placeholder="Search courses or instructors..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <svg
                            className="absolute right-3 top-2.5 h-5 w-5 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                    </div>
                    <select
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category === "all" ? "All Categories" : category}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex items-center">
                            <div className="p-3 rounded-full bg-teal-50 text-teal-600 mr-4">
                                <FaStar className="text-xl" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Popular Courses</p>
                                <p className="text-2xl font-semibold">
                                    {courses.filter(c => c.isPopular).length}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex items-center">
                            <div className="p-3 rounded-full bg-blue-50 text-blue-600 mr-4">
                                <FaChalkboardTeacher className="text-xl" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Total Courses</p>
                                <p className="text-2xl font-semibold">{courses.length}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex items-center">
                            <div className="p-3 rounded-full bg-purple-50 text-purple-600 mr-4">
                                <IoMdPricetag className="text-xl" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Categories</p>
                                <p className="text-2xl font-semibold">
                                    {categories.length - 1}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Courses Grid */}
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loading />
                    </div>
                ) : filteredCourses.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                        <p className="text-gray-500">No courses found matching your criteria</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredCourses.map((course) => (
                            <div
                                key={course._id}
                                className={`bg-white rounded-xl shadow-sm overflow-hidden border transition-all hover:shadow-md flex flex-col
                                    ${course.isPopular ? 'border-teal-300 ring-1 ring-teal-200' : 'border-gray-200'}`}
                            >
                                <div className="relative">
                                    <img
                                        src={course.image_url || "/default-image.jpg"}
                                        alt={course.title}
                                        className="h-48 w-full object-cover"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = "/default-image.jpg";
                                        }}
                                    />
                                    {course.isPopular && (
                                        <div className="absolute top-2 left-2 bg-teal-600 text-white text-xs px-2 py-1 rounded-full flex items-center">
                                            <FaStar className="mr-1" />
                                            Popular
                                        </div>
                                    )}
                                </div>

                                <div className="p-4 flex-grow">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-1 line-clamp-2">
                                        {course.title}
                                    </h3>

                                    <div className="flex items-center text-sm text-gray-500 mb-2">
                                        <FaLevelUpAlt className="mr-1" />
                                        <span className="mr-3">{course.level}</span>
                                        <IoMdPricetag className="mr-1" />
                                        <span>{course.category}</span>
                                    </div>

                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                        {course.course_description}
                                    </p>

                                    <div className="mt-auto pt-3 border-t border-gray-100">
                                        <p className="text-sm text-gray-700 mb-2">
                                            <span className="font-medium">Instructor:</span> {course.instructor}
                                        </p>
                                    </div>
                                </div>

                                <div className="px-4 pb-4">
                                    <button
                                        onClick={() => togglePopular(course.id, course.isPopular)}
                                        disabled={isUpdating === course.id}
                                        className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center
                                            ${course.isPopular
                                                ? 'bg-teal-100 text-teal-800 hover:bg-teal-200'
                                                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                            }
                                            ${isUpdating === course.id ? 'opacity-70 cursor-not-allowed' : ''}`}
                                    >
                                        {isUpdating === course.id ? (
                                            <span className="flex items-center">
                                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-800" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Updating...
                                            </span>
                                        ) : course.isPopular ? (
                                            <>
                                                <FaStar className="mr-2" />
                                                Marked as Popular
                                            </>
                                        ) : (
                                            <>
                                                <FaRegStar className="mr-2" />
                                                Mark as Popular
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PopularCourses;