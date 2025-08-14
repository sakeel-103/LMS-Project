import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import EmailInputForm from '../../components/Auth/EmailInputForm';
import OTPVerificationForm from '../../components/Auth/OTPVerificationForm';

// Constants
const STEPS = {
  REQUEST_OTP: 'requestOTP',
  VERIFY_OTP: 'verifyOTP'
};

const VerifyEmail = () => {
  const location = useLocation()

  const initialEmail = location?.state?.email

  const [currentStep, setCurrentStep] = useState(STEPS.REQUEST_OTP);
  const [formData, setFormData] = useState({
    email: initialEmail || '',
    otp: '',
  });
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
        toast.success('Email verified successfully!');
        navigate('/login');
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Invalid OTP');
    } finally {
      setIsLoading(false);
    }
  };

  // Sub-components
  const StepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${currentStep === STEPS.REQUEST_OTP
        ? 'border-teal-600 bg-teal-100 text-teal-600'
        : 'border-gray-300 text-gray-500'
        }`}>
        1
      </div>
      <div className={`w-8 h-1 ${currentStep === STEPS.REQUEST_OTP ? 'bg-gray-300' : 'bg-teal-500'
        }`}></div>
      <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${currentStep === STEPS.VERIFY_OTP
        ? 'border-teal-600 bg-teal-100 text-teal-600'
        : 'border-gray-300 text-gray-500'
        }`}>
        2
      </div>
    </div>
  );

  // Main render
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="bg-teal-600 p-6">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-white">Verify your Email</h2>
            <p className="mt-2 text-indigo-200">We'll help you verify your account</p>
          </div>
        </div>

        <div className="p-8">
          <StepIndicator />
          {currentStep === STEPS.REQUEST_OTP ? (
            <EmailInputForm isLoading={isLoading} formData={formData} handleChange={handleChange} handleRequestOTP={handleRequestOTP} />
          ) : (
            <OTPVerificationForm handleVerifyOTP={handleVerifyOTP} formData={formData} handleChange={handleChange} isLoading={isLoading} setCurrentStep={setCurrentStep} STEPS={STEPS} handleRequestOTP={handleRequestOTP} />
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;