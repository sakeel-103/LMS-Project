import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Loading from '../../../components/Loading';


const CreateQuiz = () => {
  const [formData, setFormData] = useState({
    course: '',
    title: '',
    description: '',
    start_time: '',
    end_time: '',
  });
  const [cources, setCources] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const fetchCourses = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('/api/v1/course_class/courses/');
      if (res.status === 200) {
        setCources(res.data);
      } else {
        toast.error('Failed to fetch courses');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchCourses()
  }, [])

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };


  const resetForm = () => {
    setFormData({
      course: '',
      title: '',
      description: '',
      start_time: '',
      end_time: '',
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await axios.post('api/v1/assessment/quizzes/', {
        course: formData.course,
        title: formData.title,
        description: formData.description,
        start_time: formData.start_time,
        end_time: formData.end_time,
      });
      if (res.status === 201) {
        toast.success('Quiz created successfully');
        resetForm();
      } else {
        toast.error('Failed to create quiz');
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || 'An error occurred while creating the quiz');
    } finally {
      setIsLoading(false);
    }

    resetForm();
  };

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Quiz</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Course Selection */}
        <div className="space-y-1">
          <label htmlFor="courseId" className="block text-sm font-medium text-gray-700">
            Course <span className="text-red-500">*</span>
          </label>
          <select
            name="course"
            id="course"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
            value={formData.course || ''}
            onChange={(e) => handleChange('course', e.target.value)}
            required
          >
            <option value="" disabled>Select a course</option>
            {cources.map(course => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Quiz Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
            placeholder="Enter quiz title"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            required
          />
        </div>

        {/* Description */}
        <div className="space-y-1">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
            placeholder="Enter quiz description"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={3}
          />
        </div>

        {/* Date/Time Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Start Date/Time */}
          <div className="space-y-1">
            <label htmlFor="start_time" className="block text-sm font-medium text-gray-700">
              Start Date & Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              id="start_time"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
              value={formData.start_time}
              onChange={(e) => handleChange('start_time', e.target.value)}
              required
            />
          </div>

          {/* End Date/Time */}
          <div className="space-y-1">
            <label htmlFor="end_time" className="block text-sm font-medium text-gray-700">
              End Date & Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              id="end_time"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
              value={formData.end_time}
              onChange={(e) => handleChange('end_time', e.target.value)}
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Create Quiz
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateQuiz;