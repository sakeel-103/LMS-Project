import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { FiEdit2, FiTrash2, FiBook, FiClock, FiAward, FiUser } from 'react-icons/fi';
import CourceForm from '../../components/instructor/CourceForm';

const BrowseCourse = () => {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const [imageFile, setImageFile] = useState(null);

    const [editingCourse, setEditingCourse] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const categories = ['All', 'Data Structures', 'Web Development', 'Machine Learning', 'Mobile Development', 'Cloud Computing',];
    const levels = ['Beginner', 'Intermediate', 'Advanced'];

    const fetchCourses = async () => {
        setIsLoading(true);
        try {
            const res = await axios.get('/api/v1/course_class/courses/');
            if (res.status === 200) {
                setCourses(res.data);
            } else {
                toast.error('Failed to fetch courses');
            }
        } catch (error) {
            console.error(error);
            toast.error('Internal Server Error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteCourse = async (id) => {
        if (!window.confirm('Are you sure you want to delete this course?')) return;

        try {
            const res = await axios.delete(`/api/v1/course_class/courses/${id}/`);
            if (res.status === 204) {
                setCourses(prev => prev.filter(c => c.id !== id));
                toast.success('Course deleted successfully.');
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to delete course.');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditingCourse(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!validate(editingCourse)) return;

        setIsSubmitting(true);
        try {
            const data = new FormData();
            data.append('title', editingCourse.title);
            data.append('category', editingCourse.category);
            data.append('level', editingCourse.level);
            data.append('duration', editingCourse.duration);
            data.append('instructor', editingCourse.instructor);
            data.append('course_description', editingCourse.course_description);
            data.append('prerequisites', JSON.stringify(editingCourse.prerequisites));
            if (imageFile) {
                data.append('image', imageFile);
            }
            const res = await axios.put(`/api/v1/course_class/courses/${editingCourse.id}/`, data);
            if (res.status === 200) {
                setCourses(prev =>
                    prev.map(c => (c.id === editingCourse.id ? res.data : c))
                );
                toast.success('Course updated successfully.');
                setEditingCourse(null);
                setImageFile(null);
            } else {
                toast.error('Failed to update course.');
            }
        } catch (error) {
            console.error(error);
            toast.error('An error occurred while updating the course.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const validate = (course) => {
        if (!course.title.trim()) return toast.error('Course title is required');
        if (!course.category) return toast.error('Course category selection is required');
        if (!course.level) return toast.error('Course difficulty level is required');
        if (!course.duration) return toast.error('Course duration is required');
        if (!course.instructor.trim()) return toast.error('Instructor name is required');
        if (!course.course_description.trim()) return toast.error('Course description is required');
        return true;
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    return (
        <div className="sm:mx-0 md:mx-18 p-6">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                <div className="bg-teal-600 p-6 text-white">
                    <div className="flex items-center">
                        <FiBook className="text-2xl mr-3" />
                        <h1 className="text-2xl font-bold">Browse Courses</h1>
                    </div>
                    <p className="text-blue-100 mt-2">Manage and organize your teaching materials</p>
                </div>

                <div className="p-6">
                    {editingCourse ? (
                        <>
                            {/* Show current image if exists */}
                            {editingCourse.image_url || editingCourse.image ? (
                                <div className="mb-4 flex flex-col items-center">
                                    <img
                                        src={editingCourse.image_url || editingCourse.image}
                                        alt="Course"
                                        className="w-40 h-40 object-cover rounded-lg border"
                                    />
                                    <span className="text-xs text-gray-500 mt-1">Current Image</span>
                                </div>
                            ) : null}
                            <CourceForm
                                handleSubmit={handleUpdate}
                                course={editingCourse}
                                handleChange={handleChange}
                                categories={categories}
                                levels={levels}
                                clearCourse={() => { setEditingCourse(null); setImageFile(null); }}
                                isSubmitting={isSubmitting}
                                imageFile={imageFile}
                                handleImageChange={handleImageChange}
                            />
                        </>
                    ) : isLoading ? (
                        <div className="flex justify-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
                        </div>
                    ) : courses.length === 0 ? (
                        <div className="text-center py-12">
                            <FiBook className="mx-auto text-4xl text-gray-400 mb-4" />
                            <h3 className="text-lg font-medium text-gray-700">No courses found</h3>
                            <p className="text-gray-500 mt-2">Create your first course to get started</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.map((course) => (
                                <div key={course.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200">
                                    <div className="p-5">
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{course.title}</h3>
                                        <div className="flex items-center text-sm text-gray-600 mb-1">
                                            <FiUser className="mr-2" /> {course.instructor}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 mb-1">
                                            <FiAward className="mr-2" /> {course.level}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 mb-4">
                                            <FiClock className="mr-2" /> {course.duration} hours
                                        </div>
                                        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                                            {course.course_description}
                                        </p>
                                        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                                            <span className="inline-block bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded-full">
                                                {course.category}
                                            </span>
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => setEditingCourse(course)}
                                                    className="p-2 text-teal-600 hover:bg-teal-50 rounded-full transition-colors"
                                                    title="Edit Course"
                                                >
                                                    <FiEdit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteCourse(course.id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                                                    title="Delete Course"
                                                >
                                                    <FiTrash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BrowseCourse;
