import React from 'react'
import { RefreshCwIcon } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';

const OTPVerificationForm = ({ handleVerifyOTP, formData, handleChange, isLoading, setCurrentStep, STEPS, handleRequestOTP }) => {
    return (
        <form onSubmit={handleVerifyOTP} className="space-y-6">
            <div>
                <label htmlFor="otp" className="block text-sm font-medium text-gray-700">
                    Verification Code
                </label>
                <div className="mt-1">
                    <input
                        id="otp"
                        name="otp"
                        type="number"
                        inputMode="numeric"
                        placeholder="Enter 6-digit code"
                        required
                        className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                        value={formData.otp}
                        onChange={handleChange}
                        maxLength={6}
                    />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                    Enter the verification code sent to {formData.email}
                </p>
            </div>

            <div className="flex justify-between">
                <button
                    type="button"
                    onClick={() => setCurrentStep(STEPS.REQUEST_OTP)}
                    className="py-2 px-4 text-sm font-medium text-teal-600 hover:text-indigo-500 focus:outline-none"
                >
                    Back
                </button>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="flex items-center justify-center py-2 px-6 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-75"
                >
                    {isLoading ? <LoadingSpinner /> : "Verify"}
                </button>
            </div>

            <div className="text-center">
                <button
                    type="button"
                    onClick={handleRequestOTP}
                    disabled={isLoading}
                    className="flex items-center justify-center mx-auto text-sm text-teal-600 hover:text-teal-800 disabled:opacity-50"
                >
                    <RefreshCwIcon className="h-4 w-4 mr-1" /> Resend code
                </button>
            </div>
        </form>
    )
}

export default OTPVerificationForm