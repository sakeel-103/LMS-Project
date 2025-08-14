import { MailIcon } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';

const EmailInputForm = ({ handleRequestOTP, handleChange, formData, isLoading }) => {
    return (
        <form onSubmit={handleRequestOTP} className="space-y-6">
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email Address
                </label>
                <div className="mt-1 relative">
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MailIcon className="h-5 w-5 text-gray-400" />
                    </div>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                    We'll send a verification code to this email address
                </p>
            </div>

            <div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-75"
                >
                    {isLoading ? <LoadingSpinner /> : "Send Verification Code"}
                </button>
            </div>
        </form>
    )
}

export default EmailInputForm