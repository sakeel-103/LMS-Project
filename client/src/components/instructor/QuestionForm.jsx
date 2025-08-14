import React from 'react';

const QuestionForm = ({ 
  question, 
  onSave, 
  onCancel, 
  isEditing,
  onChoiceChange,
  onAddChoice,
  onRemoveChoice,
  onCorrectAnswerChange
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave();
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">
          {isEditing ? 'Edit Question' : 'Add New Question'}
        </h2>
        <button
          onClick={onCancel}
          className="text-teal-500 hover:text-teal-700"
        >
          Back to Questions
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Question Text <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
            value={question.question_text}
            onChange={(e) => onChoiceChange('question', e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Choices <span className="text-red-500">*</span>
          </label>
          {question.choices.map((choice, index) => (
            <div key={index} className="flex items-center mb-2">
              <input
                type="radio"
                name="correctAnswer"
                checked={choice?.is_correct}
                onChange={() => onCorrectAnswerChange(index)}
                className="mr-2"
              />
              <input
                type="text"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                value={choice?.choice_text}
                onChange={(e) => onChoiceChange(index, e.target.value)}
                required
              />
              {question.choices.length > 2 && (
                <button
                  type="button"
                  onClick={() => onRemoveChoice(index)}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              )}
            </div>
          ))}

          {question.choices.length < 6 && (
            <button
              type="button"
              onClick={onAddChoice}
              className="mt-2 text-sm bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
            >
              + Add Choice
            </button>
          )}
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="submit"
            disabled={!question.question || question.choices.some(c => !c)}
            className={`px-4 py-2 rounded ${
              !question.question || question.choices.some(c => !c)
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-teal-500 text-white hover:bg-teal-600'
            }`}
          >
            Save Question
          </button>
          
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default QuestionForm;