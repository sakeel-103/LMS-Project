import React, { useContext, useState } from 'react';
import { FiBook } from 'react-icons/fi';
import { toast } from 'react-toastify';
import axios from 'axios';
import CourceForm from '../../components/instructor/CourceForm';
import { AuthContext } from '../../context/AuthContext';

const CreateCourse = () => {
  const { firstName } = useContext(AuthContext);

  const [course, setCourse] = useState({
    title: '',
    category: '',
    level: '',
    duration: '',
    instructor: firstName || 'Instructor',
    course_description: '',
    prerequisites: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ['All', 'Data Structures', 'Web Development', 'Machine Learning', 'Mobile Development', 'Cloud Computing',];
  const levels = ['Beginner', 'Intermediate', 'Advanced'];

  const clearCourse = () => {
    setCourse({
      title: '',
      category: '',
      level: '',
      duration: '',
      instructor: firstName || 'Instructor',
      course_description: '',
      prerequisites: '',
    });
    setImageFile(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourse(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const validate = () => {
    if (!course.title.trim()) {
      toast.error('Course title is required');
      return false;
    }
    if (!course.category) {
      toast.error('Course category selection is required');
      return false;
    }
    if (!course.level) {
      toast.error('Course difficulty level is required');
      return false;
    }
    if (!course.duration) {
      toast.error('Course duration is required');
      return false;
    }
    if (!course.instructor.trim()) {
      toast.error('Instructor name is required');
      return false;
    }
    if (!course.course_description.trim()) {
      toast.error('Course description is required');
      return false;
    }
    if (!imageFile) {
      toast.error('Invalid image format. Please upload a JPEG, PNG, or GIF image.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }
    setIsSubmitting(true);
    try {
      const data = new FormData();
      data.append('title', course.title);
      data.append('category', course.category);
      data.append('level', course.level);
      data.append('duration', course.duration);
      data.append('instructor', course.instructor);
      data.append('course_description', course.course_description);
      data.append('prerequisites', JSON.stringify(course.prerequisites));
      data.append('image', imageFile);

      const res = await axios.post('/api/v1/course_class/courses/', data);
      if (res.status === 201) {
        toast.success('Course created successfully');
        clearCourse();
      } else {
        toast.error('Failed to create course');
      }
    } catch (error) {
      console.log(error);
      toast.error('An error occurred while creating the course');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="sm:mx-0 md:mx-18  p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        {/* Header with gradient background */}
        <div className="bg-teal-600 p-6 text-white">
          <div className="flex items-center">
            <FiBook className="text-2xl mr-3" />
            <h1 className="text-2xl font-bold">Create New Course</h1>
          </div>
          <p className="text-blue-100 mt-2">Fill in the details below to create a new learning experience</p>
        </div>

        <CourceForm
          handleSubmit={handleSubmit}
          course={course}
          handleChange={handleChange}
          categories={categories}
          levels={levels}
          clearCourse={clearCourse}
          isSubmitting={isSubmitting}
          imageFile={imageFile}
          handleImageChange={handleImageChange}
        />
      </div>
    </div>
  );
};

export default CreateCourse;