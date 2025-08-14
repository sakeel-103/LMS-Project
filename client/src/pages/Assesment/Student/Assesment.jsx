import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { toast } from 'react-toastify'
import SideBar from './SideBar'
import axios from 'axios'
import 'react-toastify/dist/ReactToastify.css'
import { useNavigate } from 'react-router-dom'
import { formatInTimeZone } from 'date-fns-tz';
import Loading from '../../../components/Loading'

const Assessment = () => {
  const navigate = useNavigate()

  const [quizzes, setQuizzes] = useState([])

  const [courses, setCourses] = useState([])
  const [activeId, setActiveId] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const [attemptedQuizzes, setAttemptedQuizzes] = useState([])

  const fetchCourses = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('/api/v1/course_class/courses/');
      if (res.status === 200) {
        setCourses(res.data);
        if (res.data.length > 0 && !activeId) {
          setActiveId(res.data[0].id);
        }
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.detail || 'Failed to fetch courses.');
    } finally {
      setIsLoading(false);
    }
  }, [activeId]);
  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const fetchQuizzes = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('/api/v1/assessment/quizzes/');
      if (res.status === 200) {
        setQuizzes(res.data);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to fetch quizzes');
    } finally {
      setIsLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchQuizzes();
  }, []);
  const filteredQuizzes = useMemo(() => quizzes.filter(q => String(q.course) === String(activeId)), [quizzes, activeId]);

  const handleStartQuizze = (id) => {
    navigate(`/student/quize/${id}`)
  }

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev)
  }

  const calculateDuration = (startTime, endTime) => {
    if (!startTime || !endTime) return 'N/A';
    let s = typeof startTime === 'string' ? new Date(startTime) : startTime;
    let e = typeof endTime === 'string' ? new Date(endTime) : endTime;
    if (isNaN(s.getTime()) || isNaN(e.getTime())) return 'N/A';
    const diff = e.getTime() - s.getTime();
    const minutes = Math.floor(diff / 60000);
    return `${minutes} min`;
  }

  // Attempted quizes
  useEffect(() => {
    const fetchAttempted = async () => {
      const attempted = {};
      await Promise.all(
        quizzes.map(async (quiz) => {
          try {
            const res = await axios.get(`/api/v1/assessment/quizzes/${quiz.id}/attempt-status/`);
            if (res.status === 200) {
              attempted[quiz.id] = res.data.attempted;
            }
          } catch (error) {
            attempted[quiz.id] = false;
            console.error(error);
          }
        })
      );
      setAttemptedQuizzes(attempted);
    };
    if (quizzes.length > 0) {
      fetchAttempted();
    } else {
      setAttemptedQuizzes([]);
    }
  }, [quizzes]);

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='grid grid-cols-1 md:grid-cols-12 gap-0 mx-auto'>
        {/* Sidebar Column - hidden on mobile, shown on md screens */}
        <div className='hidden md:block md:col-span-3 lg:col-span-2 bg-white shadow-sm'>
          <SideBar
            courses={courses}
            activeId={activeId}
            setActiveId={setActiveId}
            isLoading={isLoading}
          />
        </div>

        {/* Mobile Sidebar Toggle - shown only on mobile */}
        <div className='md:hidden bg-white p-4 shadow-sm'>
          <button className='flex items-center text-teal-600 font-medium' onClick={toggleSidebar}>
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Browse Courses
          </button>
          {isSidebarOpen && (
            <SideBar
              courses={courses}
              activeId={activeId}
              setActiveId={setActiveId}
              isLoading={isLoading}
            />
          )}
        </div>

        {/* Main Content Area */}
        <div className='col-span-12 md:col-span-9 lg:col-span-10 p-6'>
          <div className='bg-white rounded-lg shadow-sm p-6'>
            {isLoading ? (
              <Loading />
            ) : (
              <>
                <div className='flex justify-between items-center mb-6'>
                  <h1 className='text-2xl font-bold text-gray-800'>
                    {courses.find(c => c.id === activeId)?.title || 'Select a Course'}
                  </h1>
                </div>

                {activeId ? (
                  <div className='space-y-6'>
                    <div className='bg-blue-50 border-l-4 border-blue-500 p-4 rounded'>
                      <h3 className='font-medium text-blue-800'>Course Overview</h3>
                      <p className='text-gray-600 mt-2'>
                        {courses.find(c => c.id === activeId)?.course_description || 'No description available'}
                      </p>
                    </div>

                    <div className='border border-gray-200 rounded-lg p-4'>
                      <h1 className='text-lg font-bold mb-4'>Quizzes Related to {courses.find(c => c.id === activeId)?.title || ''}</h1>
                      {filteredQuizzes.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                              <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Time</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End Time</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Questions</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {filteredQuizzes.map(quiz => {
                                const now = Date.now() + 19800000; // Adjust for UTC+5:30 timezone
                                const start = new Date(quiz.start_time).getTime();
                                const end = new Date(quiz.end_time).getTime();

                                const canStart = now >= start && now <= end; 
                                const isAttempted = attemptedQuizzes[quiz?.id]

                                return (
                                  <tr key={quiz.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      {quiz.title}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      {formatInTimeZone(quiz.start_time, 'UTC', "MMM d, yyyy h:mm a")}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      {formatInTimeZone(quiz.end_time, 'UTC', "MMM d, yyyy h:mm a")}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      {calculateDuration(quiz.start_time, quiz.end_time)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      {quiz?.questions?.length}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                      {canStart && !isAttempted ? (
                                        <button className="text-blue-600 hover:text-blue-900" onClick={() => handleStartQuizze(quiz.id)}>
                                          Start Quizze
                                        </button>
                                      ) : isAttempted ? (
                                        <button className="text-gray-600" disabled>
                                          Attempted Quizze
                                        </button>
                                      ) : now < start ? (
                                        <button className="text-yellow-600" disabled>
                                          Upcoming
                                        </button>
                                      ) : now > end ? (
                                        <button className="text-red-600" disabled>
                                          Expired
                                        </button>
                                      ) : null}
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <p className='text-gray-500'>No current quizzes available</p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className='text-center py-12'>
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <h3 className="mt-2 text-lg font-medium text-gray-900">No course selected</h3>
                    <p className="mt-1 text-gray-500">Please select a course from the sidebar to view details.</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Assessment 