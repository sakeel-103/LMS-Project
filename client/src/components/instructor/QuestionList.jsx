import React from 'react';
import { MdEdit, MdDelete } from 'react-icons/md';

const QuestionList = ({ quiz, questions, onBack, onAddQuestion, onEditQuestion, onDeleteQuestion }) => {

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold">{quiz.title}</h2>
                    <p className="text-gray-600">{quiz.description}</p>
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={onAddQuestion}
                        className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600"
                    >
                        Add Question
                    </button>
                    <button
                        onClick={onBack}
                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                    >
                        Back to Quizzes
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                {questions.length > 0 ? (
                    questions.map((question, index) => (
                        <div key={question.id} className="border border-gray-300 p-4 rounded-lg">
                            <div className="flex justify-between items-start mb-3">
                                <p className="text-lg font-medium">
                                    {index + 1}. {question.question_text}
                                </p>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => onEditQuestion(index)}
                                    >
                                        <MdEdit size={20} color="" style={{ cursor: 'pointer' }} />
                                    </button>
                                    <button
                                        onClick={() => onDeleteQuestion(question.id)}
                                    >
                                        <MdDelete size={20} color="red" style={{ cursor: 'pointer' }} />
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-2 ml-6">
                                {question.choices.map((choice, i) => (
                                    <div key={i} className="flex items-center">
                                        <input
                                            type="radio"
                                            checked={choice.is_correct}
                                            readOnly
                                            className="mr-2"
                                        />
                                        <span className={choice?.is_correct ? 'font-semibold text-green-600' : ''}>
                                            {choice?.choice_text}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        No questions yet. Click "Add Question" to get started.
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuestionList;