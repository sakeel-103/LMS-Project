import React from 'react';

const QuizList = ({ quizzes, onSelectQuiz }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Quizzes</h2>

      <div className="space-y-4">
        {quizzes.map(quiz => (
          <div key={quiz.id} className="border border-gray-300 p-4 rounded-lg hover:bg-gray-50">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold">{quiz.title}</h3>
                <p className="text-gray-600">{quiz.description}</p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => onSelectQuiz(quiz)}
                  className="px-3 py-1 bg-teal-500 text-white rounded hover:bg-teal-600 text-sm"
                >
                  Manage Questions
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizList;