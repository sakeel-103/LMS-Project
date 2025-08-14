import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify';
import Loading from '../../../components/Loading';

const Quiz = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  const [isLoading, setIsLoading] = useState(false);
  const [attemptId, setAttemptId] = useState(null);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [questions, setQuestions] = useState([]);

  const fetchQuestions = async () => {
    try {
      const res = await axios.get(`/api/v1/assessment/quizzes/${id}/`)
      if (res.status === 200) {
        const now = Date.now() + 19800000; // Adjust for UTC+5:30 timezone
        const start = new Date(res.data.start_time).getTime();
        const end = new Date(res.data.end_time).getTime();
        if (now < start || now > end) {
          toast.error('Quiz is not available at this time');
          navigate('/student/assesment');
          return;
        }

        setQuestions(res.data.questions || []);
      }
    } catch (error) {
      console.error(error)
    }
  }

  const startQuize = async () => {
    setIsLoading(true);
    try {
      const res = await axios.post(`/api/v1/assessment/quizzes/${id}/start/`);
      if (res.status != 200) {
        console.log(res.data)
      }
      toast.success(res?.data?.message)
      setAttemptId(res.data.attempt_id);
      await fetchQuestions();
    } catch (error) {
      console.error(error)
      toast.error(error?.response?.data?.error || 'Session expired or Unauthorized.! Please try again.');
      navigate('/student/assesment')
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    startQuize();
  }, [id])

  const handleAnswerSelect = (answer) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: {
        questionId: questions[currentQuestion].id,
        answer
      }
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    const answers = Object.values(selectedAnswers).map(ans => ({
      question_id: ans.questionId,
      selected_choice_ids: [ans.answer]
    }));

    setIsSubmitting(true)
    try {
      const res = await axios.post(`/api/v1/assessment/quizzes/${id}/submit_attempt/`, {
        quize_id: id,
        attempt_id: attemptId,
        responses: answers,
        is_time_expired: false
      })
      if (res.status === 200) {
        toast.success('Quiz submitted successfully');
        navigate(`/student/quize-result/${attemptId}`)
      } else {
        toast.error('Failed to submit quiz');
      }
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="grid grid-cols-12 gap-4 p-4 max-w-6xl mx-auto">

      {/* Question and chices */}
      <div className="col-span-12 lg:col-span-9 bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">
          Question {currentQuestion + 1} of {questions.length}
        </h2>
        <p className="text-lg mb-6">{questions[currentQuestion]?.question_text}</p>

        <div className="space-y-3">
          {questions[currentQuestion]?.choices.map((choice, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(choice?.id)}
              className={`w-full text-left p-3 rounded border ${selectedAnswers[currentQuestion]?.answer === choice?.id
                ? 'bg-blue-100 border-blue-500'
                : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
            >
              {choice?.choice_text}
            </button>
          ))}
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={handlePrevQuestion}
            disabled={currentQuestion === 0}
            className={`px-4 py-2 rounded ${currentQuestion === 0
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-teal-500 text-white hover:bg-teal-600'
              }`}
          >
            Previous
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button
              onClick={handleNextQuestion}
              className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-800"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || Object.keys(selectedAnswers).length !== questions.length}
              className={`px-4 py-2 rounded ${isSubmitting || Object.keys(selectedAnswers).length !== questions.length
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-green-500 text-white hover:bg-green-600'
                }`}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
            </button>
          )}
        </div>
      </div>

      {/* All Question Number */}
      <div className="col-span-12 lg:col-span-3 bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-medium mb-3">Question Navigation</h3>
        <div className="grid grid-cols-4 gap-2">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={`p-2 rounded text-center ${currentQuestion === index
                ? 'bg-teal-500 text-white'
                : selectedAnswers[index]
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 hover:bg-gray-200'
                }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <h3 className="text-lg font-medium mb-2">Progress</h3>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-teal-600 h-2.5 rounded-full"
              style={{
                width: `${(Object.keys(selectedAnswers).length / questions.length) * 100}%`
              }}
            ></div>
          </div>
          <p className="text-sm mt-1 text-gray-600">
            {Object.keys(selectedAnswers).length} of {questions.length} answered
          </p>
        </div>
      </div>
    </div>
  );
};

export default Quiz;