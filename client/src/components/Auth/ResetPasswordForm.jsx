import React from 'react'
import { KeyIcon, EyeIcon, EyeOffIcon } from 'lucide-react'
import LoadingSpinner from './LoadingSpinner'

const ResetPasswordForm = ({handleResetPassword, handleChange, showPassword, formData, setShowPassword, setCurrentStep, isLoading, STEPS }) => {
    return (
        <form onSubmit={handleResetPassword} className="space-y-6">
            <div>
                <label htmlFor="new_password" className="block text-sm font-medium text-gray-700">
                    New Password
                </label>
                <div className="mt-1 relative">
                    <input
                        id="new_password"
                        name="new_password"
                        type={showPassword ? "text" : "password"}
                        required
                        className="appearance-none block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="••••••••"
                        value={formData.new_password}
                        onChange={handleChange}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <KeyIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? (
                            <EyeOffIcon className="h-5 w-5 text-gray-400" />
                        ) : (
                            <EyeIcon className="h-5 w-5 text-gray-400" />
                        )}
                    </button>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                    Must be at least 8 characters with mixed case, numbers, and symbols
                </p>
            </div>

            <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                    Confirm Password
                </label>
                <div className="mt-1 relative">
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        required
                        className="appearance-none block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <KeyIcon className="h-5 w-5 text-gray-400" />
                    </div>
                </div>
            </div>

            <div className="flex justify-between">
                <button
                    type="button"
                    onClick={() => setCurrentStep(STEPS.VERIFY_OTP)}
                    className="py-2 px-4 text-sm font-medium text-indigo-600 hover:text-indigo-500 focus:outline-none"
                >
                    Back
                </button>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="flex items-center justify-center py-2 px-6 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-75"
                >
                    {isLoading ? <LoadingSpinner /> : "Reset Password"}
                </button>
            </div>
        </form>
    )
}

export default ResetPasswordForm