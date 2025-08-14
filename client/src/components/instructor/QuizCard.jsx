import React from 'react';
import { formatInTimeZone } from 'date-fns-tz';

const QuizCard = ({ quiz, onEdit, onDelete }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-lg text-gray-800">{quiz.title}</h3>
          <p className="text-sm text-gray-600">{quiz.description}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(quiz)}
            className="text-indigo-600 hover:text-indigo-900"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(quiz.id)}
            className="text-red-600 hover:text-red-900"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-3 text-sm">
        <div>
          <span className="font-medium">Dates:</span> {formatInTimeZone(quiz.start_time, 'UTC', "MMM d, yyyy h:mm a")} - {formatInTimeZone(quiz.end_time, 'UTC', "MMM d, yyyy h:mm a")}
        </div>
      </div>
    </div>
  );
};

export default QuizCard;