import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import Loading from "../../../components/Loading";

const QuizeResult = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const QUESTIONS_PER_PAGE = 5;

  useEffect(() => {
    const fetchResult = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`/api/v1/assessment/quizzes/attempts/${id}/`);
        if (res.status !== 200) {
          toast.error("Failed to fetch quiz result");
          return;
        }
        setResult(res.data);
      } catch (error) {
        console.error(error);
        toast.error(error?.response?.data?.error || "Failed to fetch quiz result");
      }
      setLoading(false);
    };
    fetchResult();
  }, [id]);

  if (loading) return <Loading />;
  if (!result) return <div className="text-center text-gray-600 mt-32">No result found.</div>;

  const percentage = result.score.toFixed(2);
  const totalPages = Math.ceil(result.feedback.length / QUESTIONS_PER_PAGE);
  const startIdx = (page - 1) * QUESTIONS_PER_PAGE;
  const endIdx = startIdx + QUESTIONS_PER_PAGE;
  const feedbackToShow = result.feedback.slice(startIdx, endIdx);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 mt-20">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <div className="flex flex-col items-center text-center mb-8">
          {result.is_passed ? (
            <FaCheckCircle className="w-14 h-14 text-green-600 mb-3" />
          ) : (
            <FaTimesCircle className="w-14 h-14 text-red-600 mb-3" />
          )}
          <h2 className="text-2xl font-bold text-gray-800">Quiz Summary</h2>
          <div className="flex flex-wrap justify-center gap-6 mt-4">
            <div className="bg-blue-50 border border-blue-200 px-5 py-3 rounded-md text-teal-900 font-medium">
              Percentage: <span className="font-bold">{percentage}%</span>
            </div>
            <div className="bg-purple-50 border border-purple-200 px-5 py-3 rounded-md text-purple-900 font-medium">
              Score: <span className="font-bold">{result.correct_answers} / {result.total_questions}</span>
            </div>
            <div className={`px-5 py-3 rounded-md font-medium border ${result.is_passed ? "bg-green-50 text-green-800 border-green-200" : "bg-red-50 text-red-800 border-red-200"}`}>
              {result.is_passed ? "Status: Passed" : "Status: Failed"}
            </div>
          </div>
        </div>

        <hr className="my-6 border-gray-200" />

        <div className="space-y-6">
          {feedbackToShow.map((fb, idx) => (
            <div
              key={startIdx + idx}
              className="p-5 border border-gray-200 rounded-md bg-gray-50 shadow-sm"
            >
              <div className="mb-2 text-gray-800 font-semibold">
                Q{startIdx + idx + 1}. {fb.question_text}
              </div>
              <div className="mb-1 text-gray-700">
                <strong>Your Answer: </strong>
                <span className={fb.is_correct ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
                  {fb.user_answer || "No answer provided"}
                </span>
              </div>
              <div className="mb-1 text-gray-700">
                <strong>Correct Answer: </strong>
                <span className="text-green-700 font-semibold">{fb.correct_answer}</span>
              </div>
              <div className="mt-3">
                {fb.is_correct ? (
                  <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    <FaCheckCircle className="mr-1" /> Correct
                  </span>
                ) : (
                  <span className="inline-flex items-center px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                    <FaTimesCircle className="mr-1" /> Incorrect
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
            >
              Previous
            </button>
            <span className="text-gray-800 font-semibold">
              Page {page} of {totalPages}
            </span>
            <button
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
            >
              Next
            </button>
          </div>
        )}

        <div className="mt-10 text-center">
          <button
            className="w-full sm:w-auto px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-md font-medium transition"
            onClick={() => navigate("/student/assesment")}
          >
            Back to Assessments
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizeResult;
