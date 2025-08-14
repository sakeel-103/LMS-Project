import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { 
  FiBookOpen, 
  FiEdit2, 
  FiUpload, 
  FiCalendar,
  FiArrowRight 
} from 'react-icons/fi'

const CourseManagement = () => {
  const navigate = useNavigate()

  const buttonConfigs = [
    {
      title: "Browse",
      path: "/instructor/cource-management/browse-courses",
      icon: <FiBookOpen className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
    {
      title: "Create",
      path: "/instructor/cource-management/create-cource",
      icon: <FiEdit2 className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
    {
      title: "Upload",
      path: "/instructor/cource-management/upload-materials",
      icon: <FiUpload className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
    {
      title: "Live Classes",
      path: "/instructor/cource-management/live-classes",
      icon: <FiCalendar className="w-4 h-4 sm:w-5 sm:h-5" />,
    }
  ]

  return (
    <div className="min-h-screen py-1 px-4 sm:px-6 bg-gray-50">
      <div className="relative max-w-7xl mx-auto w-full">
        {/* Background elements */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-purple-400 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-indigo-400 rounded-full filter blur-3xl opacity-20"></div>
        
        {/* Header */}
        <div className="flex flex-col items-center gap-6 pt-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-600 to-gray-800">
              Course Management
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Unlock your potential with TrackAdemy
          </p>
        </div>

        {/* Navigation Buttons - Horizontal on small screens */}
        <div className="mt-8 flex flex-row flex-wrap justify-center gap-2 sm:gap-4 md:gap-6 px-2 sm:px-4">
          {buttonConfigs.map((button, index) => (
            <button
              key={index}
              onClick={() => navigate(button.path)}
              className="group flex items-center gap-2 p-3 sm:p-4 rounded-lg bg-white shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 hover:border-teal-200"
            >
              <div className={`p-2 rounded-md bg-teal-50 text-teal-600 group-hover:bg-teal-100 transition-colors`}>
                {button.icon}
              </div>
              <div className="text-left">
                <span className="text-sm sm:text-base font-medium text-gray-700">{button.title}</span>
                <FiArrowRight className="ml-1 text-xs text-gray-500 group-hover:text-teal-600 transition-all" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Displaying the Children */}
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6">
        <Outlet />
      </div>
    </div>
  )
}

export default CourseManagement