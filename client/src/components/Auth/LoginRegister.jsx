import React from 'react'
import { Link } from 'react-router-dom'

const LoginRegister = () => {
    return (
        <div className="w-full md:w-1/2 text-center md:text-left mb-8 md:mb-0 md:pr-8">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-800 tracking-tight">
                <span className="inline-block animate-text-reveal bg-clip-text text-transparent bg-gray-600">Your</span>{' '}
                <span className="inline-block animate-text-reveal [animation-delay:200ms] bg-clip-text text-transparent bg-gray-600">Learning</span>{' '}
                <span className="inline-block animate-text-reveal [animation-delay:400ms] bg-clip-text text-transparent bg-gray-600">Management</span>{' '}
                <span className="inline-block animate-text-reveal [animation-delay:600ms] bg-clip-text text-transparent bg-gray-600">System</span>
            </h2>
            <p className="text-lg md:text-xl mb-8 text-gray-600 max-w-lg mx-auto md:mx-0">
                Unlock a world of knowledge with our comprehensive courses, expert instructors, and flexible learning options. Sign in to continue your journey!
            </p>
            <div className="flex justify-center md:justify-start gap-4">
                <Link
                    to="/register"
                    className="bg-teal-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:from-blue-700 hover:to-green-700 transition duration-300 transform hover:-translate-y-1"
                >
                    Get Started
                </Link>
                <Link
                    to="/cource"
                    className="bg-white text-indigo-700 font-semibold py-3 px-8 rounded-lg shadow-md border border-gray-100 hover:bg-gray-100 transition duration-300 transform hover:-translate-y-1"
                >
                    Explore Courses
                </Link>
            </div>
        </div>
    )
}

export default LoginRegister