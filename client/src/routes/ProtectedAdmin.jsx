import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { FiLoader } from 'react-icons/fi';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedAdmin = () => {
  const { isLoggedIn, role } = useContext(AuthContext)

  if (isLoggedIn === null) {
    return (
      <div className="flex justify-center items-center h-40">
        <FiLoader className="animate-spin text-4xl text-blue-600" />
      </div>
    )
  }

  return isLoggedIn && role == 'ADMIN' ? <Outlet /> : <Navigate to={'/login'} />
}

export default ProtectedAdmin