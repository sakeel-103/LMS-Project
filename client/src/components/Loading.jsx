import React from 'react'

const Loading = () => {
  return (
    <div className="bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600 mx-auto"></div>
        <p className="mt-4 text-center">Loading...</p>
      </div>
    </div>
  )
}

export default Loading