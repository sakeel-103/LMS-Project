import React, { useEffect, useState } from 'react';
import QuizCard from '../../../components/instructor/QuizCard';
import QuizForm from '../../../components/instructor/QuizForm';
import axios from 'axios';
import { toast } from 'react-toastify';
import Loading from '../../../components/Loading';

const ExistingQuiz = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [cources, setCources] = useState([])
  const [isLoading, setIsLoading] = useState(true);

  const fetchExisting = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('/api/v1/assessment/quizzes/')
      if (res.status === 200) {
        setQuizzes(res.data)
      }
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || 'Failed to fetch existing quizzes');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCourses = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('/api/v1/course_class/courses/');
      if (res.status === 200) {
        setCources(res.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExisting();
    fetchCourses()
  }, []);

  const [formData, setFormData] = useState({
    course: '',
    title: '',
    description: '',
    start_time: '',
    end_time: '',
  });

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
    setIsEditing(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsEditing(true);
    try {
      const res = await axios.patch(`api/v1/assessment/quizzes/${editingId}/`, {
        course: formData.course,
        title: formData.title,
        description: formData.description,
        start_time: formData.start_time,
        end_time: formData.end_time
      })
      if (res.status === 200) {
        toast.success('Quiz updated successfully');
        setQuizzes(prev => prev.map(quiz => quiz.id === res.data.id ? res.data : quiz));
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to create or update quiz');
    } finally {
      setIsEditing(false);
      setEditingId(null);
      resetForm();
    }

    resetForm();
  };

  const handleEdit = (quiz) => {
    setFormData(quiz);
    setIsEditing(true);
    setEditingId(quiz.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this quiz?')) {
      return
    }
    setIsLoading(true);
    try {
      await axios.delete(`/api/v1/assessment/quizzes/${id}/`);
      setQuizzes(prev => prev.filter(quiz => quiz.id !== id));
      if (formData.id === id) resetForm();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to delete quiz');
    } finally {
      setIsLoading(false)
    }
  };

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEditing ? 'Edit Quiz' : 'Existing Quizzes'}
      </h1>

      {isEditing ? (
        <QuizForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          isEditing={isEditing}
          onCancel={resetForm}
          cources={cources}
        />
      ) : (
        <>
          {quizzes.length === 0 ? (
            <p className="text-gray-500">No quizzes available.</p>
          ) : (
            <div className="space-y-4">
              {quizzes.map(quiz => (
                <QuizCard
                  key={quiz.id}
                  quiz={quiz}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ExistingQuiz;