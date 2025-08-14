import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

const FeedbackForm = () => {
    const navigate = useNavigate();
    const { id } = useParams()
    const { firstName, email } = useContext(AuthContext)

    const [profileImageUrl, setProfileImageUrl] = useState('')
    const [course, setCourse] = useState({});

    const fetchCourseDetails = async () => {
        try {
            const res = await axios.get(`/api/v1/course_class/courses/${id}`)
            if (res.status === 200) {
                setCourse(res.data)
            }
        } catch (error) {
            console.error(error)
            toast.error(error.response?.data?.message || 'Failed to fetch course details')
        }
    }
    useEffect(() => {
        fetchCourseDetails()
    }, [id])

    useEffect(() => {
        const fetchImageUrl = async () => {
            if (!email) return;
            try {
                const res = await axios.get(`/api/v1/accounts/profile-photo/?email=${email}`);
                if (res.status == 200) {
                    console.log("Image URL", res.data.profile_photo_url)
                    setProfileImageUrl(res.data.profile_photo_url);
                }
            } catch (error) {
                console.error("Error fetching profile image:", error);
            }
        }
        fetchImageUrl()
    }, [email])

    const [feedback, setFeedback] = useState({
        rating: 0,
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFeedback(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRating = (value) => {
        setFeedback(prev => ({
            ...prev,
            rating: value
        }));
    };

    const validate = () => {
        if (feedback.rating <= 0) {
            toast.error("Please select a rating.");
            return false;
        }
        if (feedback.message.trim() === "") {
            toast.error("Please enter your feedback message.");
            return false;
        }
        return true;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return
        try {
            const res = await axios.post('/api/v1/course_class/feedback/', {
                course: id,
                course_category: course.category,
                course_title: course.title,
                instructor_name: course.instructor,
                user_name: firstName,
                rating: feedback.rating,
                feedback: feedback.message,
                user_profile_image: profileImageUrl
            })
            if (res.status == 201) {
                toast.success("Thank you for your feedback!");
                navigate(-1);
            } else {
                toast.error("Failed to submit feedback. Please try again.");
            }
        } catch (error) {
            console.error(error);
            toast.error(error?.response?.data?.error || "Something went wrong. Please try again!");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 py-8 px-6 sm:px-10">
            <div className="max-w-3xl w-full mx-auto bg-white rounded-2xl shadow-xl overflow-hidden p-10">
                <div className="text-center mb-8">
                    <div className="mb-8 border-2 border-teal-600 rounded-lg p-6 bg-teal-600 text-center shadow">
                        <h1 className="text-4xl font-extrabold text-white tracking-tight">Feedback Form</h1>
                    </div>
                    <p className="text-gray-600 text-base sm:text-lg">
                        We would love to hear your thoughts, suggestions, concerns, or problems with anything so we can improve!
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                    {/* Rating Section */}
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Rate Your Experience</h2>
                        <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <svg
                                    key={star}
                                    onClick={() => handleRating(star)}
                                    className={`w-8 h-8 cursor-pointer transition duration-200 ${feedback.rating >= star ? "fill-yellow-400" : "fill-gray-300"
                                        }`}
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.156 3.564a1 1 0 00.95.69h3.741c.969 0 1.371 1.24.588 1.81l-3.027 2.2a1 1 0 00-.364 1.118l1.157 3.564c.3.921-.755 1.688-1.538 1.118l-3.027-2.2a1 1 0 00-1.176 0l-3.027 2.2c-.783.57-1.837-.197-1.538-1.118l1.157-3.564a1 1 0 00-.364-1.118L2.355 8.991c-.783-.57-.38-1.81.588-1.81h3.741a1 1 0 00.95-.69l1.156-3.564z" />
                                </svg>
                            ))}
                            <span className="ml-2 text-gray-600 text-sm">
                                {feedback.rating > 0 ? `(${feedback.rating}/5)` : "( Click to rate )"}
                            </span>
                        </div>
                    </div>


                    {/* Feedback Message */}
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                            Describe Your Feedback: *
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            required
                            value={feedback.message}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                            placeholder="Please describe your feedback in detail..."
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-center">
                        <button
                            type="submit"
                            className="px-8 py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-sm hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition duration-300"
                        >
                            Submit Feedback
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FeedbackForm;
