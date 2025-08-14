import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import EmailInputForm from '../../components/Auth/EmailInputForm';
import OTPVerificationForm from '../../components/Auth/OTPVerificationForm';
import ResetPasswordForm from '../../components/Auth/ResetPasswordForm';

// Constants
const STEPS = {
  REQUEST_OTP: 'requestOTP',
  VERIFY_OTP: 'verifyOTP',
  RESET_PASSWORD: 'resetPassword'
};

const ForgotPassword = () => {
  // State management
  const [currentStep, setCurrentStep] = useState(STEPS.REQUEST_OTP);
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    new_password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    if (!formData.email) {
      toast.error('Please enter your email address');
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post('/api/v1/accounts/otp/request/', {
        email: formData.email
      });
      if (res.status === 200) {
        toast.success(res.data.message);
        setCurrentStep(STEPS.VERIFY_OTP);
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (!formData.otp || formData.otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post('api/v1/accounts/otp/verify/', {
        email: formData.email,
        otp: formData.otp
      });
      if (res.status === 200) {
        toast.success('OTP verified successfully!');
        setCurrentStep(STEPS.RESET_PASSWORD);
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Invalid OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (formData.new_password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post('api/v1/accounts/password-reset/verify/', {
        email: formData.email,
        otp: formData.otp,
        new_password: formData.new_password,
        confirm_password: formData.confirmPassword
      });
      if (res.status === 200) {
        toast.success('Password reset successfully!');
        navigate('/login');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reset password');
    } finally {
      setIsLoading(false);
    }
  };

  // Sub-components
  const LoadingSpinner = () => (
    <svg
      className="animate-spin h-5 w-5 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  const StepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {Object.values(STEPS).map((step, index) => (
        <React.Fragment key={step}>
          <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${currentStep === step
            ? 'border-teal-600 bg-teal-100 text-teal-600'
            : 'border-gray-300 text-gray-500'
            }`}>
            {index + 1}
          </div>
          {index < Object.values(STEPS).length - 1 && (
            <div className={`w-8 h-1 ${Object.values(STEPS).indexOf(currentStep) > index
              ? 'bg-teal-500'
              : 'bg-gray-300'
              }`}></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="bg-teal-600 p-6">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-white">Reset your password</h2>
            <p className="mt-2 text-teal-200">We'll help you get back into your account</p>
          </div>
        </div>

        <div className="p-8">
          <StepIndicator />
          {currentStep == 'requestOTP' && (
            <EmailInputForm isLoading={isLoading} formData={formData} handleChange={handleChange} handleRequestOTP={handleRequestOTP} />
          )}
          {currentStep == 'verifyOTP' && (
            <OTPVerificationForm handleVerifyOTP={handleVerifyOTP} formData={formData} handleChange={handleChange} isLoading={isLoading} setCurrentStep={setCurrentStep} STEPS={STEPS} handleRequestOTP={handleRequestOTP} />
          )}
          {currentStep == 'resetPassword' && (
            <ResetPasswordForm handleResetPassword={handleResetPassword} handleChange={handleChange} showPassword={showPassword} formData={formData} setShowPassword={setShowPassword} setCurrentStep={setCurrentStep} isLoading={isLoading} STEPS={STEPS} />
          )}


          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="flex items-center justify-center text-sm font-medium text-teal-600 hover:text-teal-800"
            >
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;