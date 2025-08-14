import React from 'react'
import { RouterProvider } from 'react-router-dom'
import router from './routes/AppRouter'
import AuthProvider from './context/AuthContext'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
    <AuthProvider>
      <ToastContainer />
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App