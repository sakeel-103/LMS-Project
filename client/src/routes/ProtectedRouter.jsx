import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { FiLoader } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = () => {
  const { isLoggedIn } = useContext(AuthContext)

  if (isLoggedIn === null) {
    return (
      <div className="flex justify-center items-center h-40">
        <FiLoader className="animate-spin text-4xl text-blue-600" />
      </div>
    )
  }
  return isLoggedIn ? <Outlet /> : <Navigate to={'/login'} />
}

export default ProtectedRoute