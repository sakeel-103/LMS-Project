import React, { useState, useEffect } from 'react';
import QuizList from '../../../components/instructor/QuizList';
import QuestionList from '../../../components/instructor/QuestionList';
import QuestionForm from '../../../components/instructor/QuestionForm';
import axios from 'axios';
import { toast } from 'react-toastify';
import Loading from '../../../components/Loading';

const CreateQuestion = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [isEditingQuestion, setIsEditingQuestion] = useState(false);
  const [isAddQuestion, setIsAddQuestion] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [newQuestion, setNewQuestion] = useState({
    question: '',
    choices: ['', '', ''],
    correctAnswer: 0
  });

  const [isLoading, setIsLoading] = useState(false);


  const fetchQuizzes = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('/api/v1/assessment/quizzes/')
      if (res.status === 200) {
        setQuizzes(res.data);
      }
    } catch (error) {
      console.error(error)
      toast.error(error.response?.data?.message || 'Failed to fetch quizzes');
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchQuizzes();
  }, [])

  useEffect(() => {
    if (selectedQuiz && selectedQuiz.id) {
      const fetchQuestions = () => {
        setQuestions(selectedQuiz.questions || []);
      };
      fetchQuestions();
    } else {
      setQuestions([]);
    }
  }, [selectedQuiz]);


  // Question management functions
  const handleAddQuestion = () => {
    setIsEditingQuestion(false);
    setNewQuestion({
      question: '',
      choices: ['', '', ''],
      correctAnswer: 0
    });
    setIsAddQuestion(true)
  };

  const handleEditQuestion = (index) => {
    setIsAddQuestion(false);
    setCurrentQuestionIndex(index);
    // Normalize for editing form
    const q = questions[index];
    setNewQuestion({
      question: q.question_text,
      choices: q.choices
        ? q.choices.map(c => ({
          choice_text: c.choice_text,
          is_correct: !!c.is_correct
        }))
        : [{ choice_text: '', is_correct: false }, { choice_text: '', is_correct: false }, { choice_text: '', is_correct: false }],
      correctAnswer: q.choices ? q.choices.findIndex(c => c.is_correct) : 0,
      id: q.id
    });
    setIsEditingQuestion(true);
  };

  const handleSaveQuestion = () => {
    if (isEditingQuestion) {
      // PATCH question
      const updateQuestionAndChoices = async () => {
        setIsLoading(true);
        try {
          const q = questions[currentQuestionIndex];
          const questionPayload = {
            quiz: selectedQuiz.id,
            question_text: newQuestion.question,
            question_type: 'mcq',
            points: 1
          };
          await axios.patch(`/api/v1/assessment/questions/${q.id}/`, questionPayload);

          // PATCH or re-create choices
          // For simplicity, delete all old choices and re-create
          if (Array.isArray(q.choices)) {
            for (const c of q.choices) {
              if (c.id) await axios.delete(`/api/v1/assessment/choices/${c.id}/`);
            }
          }
          const choicesPayloads = newQuestion.choices.map((choice, idx) => ({
            question: q.id,
            choice_text: typeof choice === 'object' ? choice.choice_text : choice,
            is_correct: newQuestion.correctAnswer === idx
          }));
          const createdChoices = [];
          for (const payload of choicesPayloads) {
            const cRes = await axios.post('/api/v1/assessment/choices/', payload);
            createdChoices.push(cRes.data);
          }

          // Update local state
          const updatedQuestions = [...questions];
          updatedQuestions[currentQuestionIndex] = {
            ...q,
            question_text: newQuestion.question,
            choices: createdChoices
          };
          setQuestions(updatedQuestions);
          toast.success('Question updated successfully');
        } catch (error) {
          console.error(error);
          toast.error(error.response?.data?.message || 'Failed to update question/choices');
        } finally {
          setIsEditingQuestion(false);
          setIsAddQuestion(false);
          setIsLoading(false);
        }
      };
      updateQuestionAndChoices();
      return;
    }

    // Add new question: POST question, then POST choices
    const createQuestionAndChoices = async () => {
      setIsLoading(true);
      try {
        // 1. Create question
        const questionPayload = {
          quiz: selectedQuiz.id,
          question_text: newQuestion.question,
          question_type: 'mcq',
          points: 1
        };
        const qRes = await axios.post('/api/v1/assessment/questions/', questionPayload);
        const questionId = qRes.data.id;

        // 2. Create choices
        const choicesPayloads = newQuestion.choices.map((choice, idx) => ({
          question: questionId,
          choice_text: typeof choice === 'object' ? choice.choice_text : choice,
          is_correct: newQuestion.correctAnswer === idx
        }));
        const createdChoices = [];
        for (const payload of choicesPayloads) {
          const cRes = await axios.post('/api/v1/assessment/choices/', payload);
          createdChoices.push(cRes.data);
        }

        // 3. Update local state
        setQuestions([...questions, {
          ...qRes.data,
          choices: createdChoices
        }]);
        toast.success('Question and choices created successfully');
      } catch (error) {
        console.error(error);
        toast.error(error.response?.data?.message || 'Failed to create question/choices');
      } finally {
        setIsEditingQuestion(false);
        setIsAddQuestion(false);
        setIsLoading(false);
      }
    };
    createQuestionAndChoices();
  };

  const handleDeleteQuestion = (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      const deleteQuestionAndChoices = async () => {
        setIsLoading(true);
        try {
          // Delete choices first
          const q = questions.find(q => q.id === id);
          if (q && Array.isArray(q.choices)) {
            for (const c of q.choices) {
              if (c.id) await axios.delete(`/api/v1/assessment/choices/${c.id}/`);
            }
          }
          // Delete question
          await axios.delete(`/api/v1/assessment/questions/${id}/`);
          setQuestions(questions.filter(q => q.id !== id));
          toast.success('Question deleted successfully');
        } catch (error) {
          console.error(error);
          toast.error(error.response?.data?.message || 'Failed to delete question');
        } finally {
          setIsLoading(false);
        }
      };
      deleteQuestionAndChoices();
    }
  };

  const handleChoiceChange = (index, value) => {
    if (index === 'question') {
      setNewQuestion({ ...newQuestion, question: value });
    } else {
      const updatedChoices = [...newQuestion.choices];
      updatedChoices[index] = value;
      setNewQuestion({ ...newQuestion, choices: updatedChoices });
    }
  };

  const handleAddChoice = () => {
    setNewQuestion({
      ...newQuestion,
      choices: [...newQuestion.choices, '']
    });
  };

  const handleRemoveChoice = (index) => {
    const updatedChoices = newQuestion.choices.filter((_, i) => i !== index);
    setNewQuestion({
      ...newQuestion,
      choices: updatedChoices,
      correctAnswer: newQuestion.correctAnswer >= index ? newQuestion.correctAnswer - 1 : newQuestion.correctAnswer
    });
  };

  const handleCorrectAnswerChange = (index) => {
    setNewQuestion({ ...newQuestion, correctAnswer: index });
  };

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="mx-auto bg-white rounded-lg shadow-md">
      {!selectedQuiz || !selectedQuiz.id ? (
        <QuizList
          quizzes={quizzes}
          onSelectQuiz={setSelectedQuiz}
        />

      ) : isEditingQuestion || isAddQuestion ? (
        <QuestionForm
          question={newQuestion}
          onSave={handleSaveQuestion}
          onCancel={() => [setIsEditingQuestion(false), setIsAddQuestion(false)]}
          isEditing={isEditingQuestion}
          onChoiceChange={handleChoiceChange}
          onAddChoice={handleAddChoice}
          onRemoveChoice={handleRemoveChoice}
          onCorrectAnswerChange={handleCorrectAnswerChange}
        />
      ) : (
        <QuestionList
          quiz={selectedQuiz}
          questions={questions}
          onBack={() => setSelectedQuiz(null)}
          onAddQuestion={handleAddQuestion}
          onEditQuestion={handleEditQuestion}
          onDeleteQuestion={handleDeleteQuestion}
        />
      )}
    </div>
  );
};

export default CreateQuestion;