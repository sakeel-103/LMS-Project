import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaStar, FaCheck, FaTimes, FaUser } from 'react-icons/fa'
import Loading from '../../components/Loading'
import LoadingSpinner from '../../components/Auth/LoadingSpinner'

const UserFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isEditing, setIsEditing] = useState(null)

  const fetchFeedbacks = async () => {
    setIsLoading(true)
    try {
      const res = await axios.get('/api/v1/course_class/feedback/')
      if (res.status === 200) {
        setFeedbacks(res.data)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleVerified = async (id) => {
    setIsEditing(id)
    try {
      const feedback = feedbacks.find(fb => fb.id === id)
      const newVerifiedStatus = !feedback.verified

      await axios.patch(`/api/v1/course_class/feedback/${id}/`, {
        verified: newVerifiedStatus
      })

      setFeedbacks(prev => prev.map(fb =>
        fb.id === id ? { ...fb, verified: newVerifiedStatus } : fb
      ))
    } catch (error) {
      console.error('Verification failed:', error)
    } finally {
      setIsEditing(null)
    }
  }

  useEffect(() => {
    fetchFeedbacks()
  }, [])


  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <div className="bg-white overflow-hidden shadow-lg rounded-lg mb-8">
        <div className="bg-teal-600 px-6 py-8 justify-center items-center text-center rounded-lg mb-8">
          <h1 className="text-3xl font-bold text-white text-ce">Course Feedback Review</h1>
        </div>
      </div>

      {isLoading ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {feedbacks.map((fb) => (
            <div
              key={fb.id}
              className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-full flex flex-col"
            >
              <div className="flex gap-4 mb-4">
                {fb.user_profile_image ? (
                  <img
                    src={fb.user_profile_image}
                    alt={fb.user_name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-gray-200 flex-shrink-0"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = ''
                      e.target.className = 'hidden'
                    }}
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center flex-shrink-0">
                    <FaUser className="text-gray-400 text-xl" />
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">{fb.user_name}</h3>
                  <p className="text-sm text-gray-500 line-clamp-1">
                    {fb.course_title}
                  </p>
                </div>
              </div>

              <div className="flex items-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`${i < fb.rating ? 'text-yellow-400' : 'text-gray-300'} text-lg`}
                  />
                ))}
                <span className="ml-2 text-sm text-gray-500">
                  {fb.rating.toFixed(1)}/5
                </span>
              </div>

              <p className="text-gray-700 mb-4 line-clamp-3 flex-grow">{fb.feedback}</p>

              <div className="mt-auto pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">
                    {new Date(fb.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>

                  <button
                    onClick={() => toggleVerified(fb.id)}
                    disabled={isEditing === fb.id}
                    className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${fb.verified
                      ? 'bg-green-50 text-green-700 hover:bg-green-100'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                  >
                    {isEditing === fb.id ? (
                      <LoadingSpinner size="small" />
                    ) : (
                      <>
                        {fb.verified ? (
                          <FaCheck className="text-green-500 text-xs" />
                        ) : (
                          <FaTimes className="text-gray-500 text-xs" />
                        )}
                        {fb.verified ? 'Verified' : 'Unverified'}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default UserFeedback