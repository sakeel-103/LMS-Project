import { Link } from 'react-router-dom';
import { FaBook, FaChartLine, FaCertificate, FaVideo, FaQuestionCircle, FaEnvelope, FaChevronDown, FaTwitter, FaLinkedin } from 'react-icons/fa';
import HomeImage from '../assets/HomeImage.jpg';

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import Loading from '../components/Loading';
import AllowedFeedback from '../components/AllowedFeedback';
import StatisticalSection from '../components/StatisticalSection';
import CourseCard from '../components/Courses/CourseCard';
import { AuthContext } from '../context/AuthContext';

function Home() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const [feedbacks, setFeedbacks] = useState([])

    const [studentCnt, setStudentCnt] = useState(0)
    const [instructorCnt, setInstructorCnt] = useState(0)
    const [courseCnt, setCourseCnt] = useState(0)
    const [popularCourseCnt, setPopularCourseCnt] = useState(0)

    const [popularCourses, setPopularCourses] = useState([])

    // Add instructors state
    const [instructors, setInstructors] = useState([])

    const fetchFeedbacks = async () => {
        setIsLoading(true)
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/course_class/feedback/?verified=true`)
            if (res.status === 200) {
                setFeedbacks(res.data)
            }
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchUserCounts = async () => {
        try {
            const studentRes = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/accounts/count/?user_type=1`)
            const instructorRes = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/accounts/count/?user_type=2`)
            const courseCountRes = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/course_class/course-count/`)
            setStudentCnt(studentRes?.data?.count)
            setInstructorCnt(instructorRes?.data?.count)
            setCourseCnt(courseCountRes?.data?.total_course)
            setPopularCourseCnt(courseCountRes?.data?.popular_course)
        } catch (error) {
            console.error(error)
        }
    }

    const fetchPopularCourses = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/course_class/courses/?isPopular=true`)
            if (res.status == 200) {
                setPopularCourses(res.data)
            }
        } catch (error) {
            console.error(error)
        }
    }

    const fetchInstructors = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/accounts/instructors/`);
            if (res.status === 200) {
                setInstructors(res.data);
            }
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        setIsLoading(true)

        fetchUserCounts()
        fetchFeedbacks()
        fetchPopularCourses()
        fetchInstructors()

        setIsLoading(false)
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccessMessage('');
        setErrorMessage('');
        setIsLoading(true);

        try {
            const emailToSend = email.trim().toLowerCase();
            const res = await axios.post('/api/v1/subscribe/', {
                email: emailToSend
            })

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Subscription failed');
            }

            setSuccessMessage(data.message);
            setEmail('');
        } catch (error) {
            setErrorMessage(
                error.message === 'This email is already subscribed.'
                    ? error.message
                    : 'Please enter a valid email address'
            );
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <Loading />
    }

    return (
        <>
            <style>
                {`
                    section.container {
                        max-width: 100%;
                        overflow-x: hidden;
                    }
                    @media (max-width: 768px) {
                        section.container .flex {
                            flex-direction: column;
                            align-items: center;
                        }
                        section.container img {
                            max-width: 100%;
                            height: auto;
                        }
                    }
                `}
            </style>
            <div className="min-h-screen bg-gray-50 text-gray-800 w-full overflow-x-hidden">
                <div className="px-2 sm:px-6 py-8 max-w-7xl mx-auto w-full no-horizontal-scroll">
                    {/* Header Section */}
                    <section className="container mx-auto py-12 bg-teal-600 animate-fade-in relative overflow-hidden rounded-xl">
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-700 rounded-full filter blur-3xl opacity-20"></div>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-400 rounded-full filter blur-3xl opacity-20"></div>
                        <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-4">
                            <div className="w-full md:w-1/2 mb-6 md:mb-0 flex justify-center md:justify-start">
                                <div className="w-full md:w-4/5 p-2">
                                    <img
                                        src={HomeImage}
                                        alt="Group of students learning"
                                        className="w-full h-auto rounded-xl shadow-md object-cover max-h-[300px] transition-transform duration-300 hover:-translate-y-1"
                                    />
                                </div>
                            </div>
                            <div className="w-full md:w-1/2 text-center md:text-left md:ml-6 p-4">
                                <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white tracking-tight">
                                    <span className="inline-block animate-text-reveal[animation-delay:0ms]">Welcome</span>{' '}
                                    <span className="inline-block animate-text-reveal [animation-delay:200ms]">to</span>{' '}
                                    <span className="inline-block animate-text-reveal [animation-delay:400ms]">Your</span>{' '}
                                    <span className="inline-block animate-text-reveal [animation-delay:600ms]">Learning</span>{' '}
                                    <span className="inline-block animate-text-reveal[animation-delay:800ms]">Journey</span>
                                </h2>
                                <p className="text-base md:text-lg mb-6 text-teal-100 max-w-lg">
                                    Access a wide range of courses, track your progress, and earn certifications.
                                </p>
                                <div className="flex justify-center md:justify-start gap-4">
                                    <Link
                                        to="/register"
                                        className="bg-teal-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-teal-800 transition duration-300 transform hover:-translate-y-1"
                                    >
                                        Get Started
                                    </Link>
                                    <Link
                                        to="/cource"
                                        className="bg-white text-teal-700 font-semibold py-2 px-6 rounded-lg shadow-md border border-gray-100 hover:bg-gray-100 transition duration-300 transform hover:-translate-y-1"
                                    >
                                        Explore Courses
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Features Section */}
                    <section className="container mx-auto py-8 bg-gray-50">
                        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Choose Us?</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto px-4">
                            {[
                                {
                                    icon: <FaBook className="text-4xl text-teal-600 mx-auto mb-4" />,
                                    title: 'Online & Offline Learning',
                                    desc: 'Learn anytime, anywhere with flexible access to courses.',
                                    redirectLink: '/cource',
                                },
                                {
                                    icon: <FaVideo className="text-4xl text-teal-600 mx-auto mb-4" />,
                                    title: 'Live & Recorded Classes',
                                    desc: 'Join live sessions or watch recorded lectures at your convenience.',
                                    redirectLink: '/cource',
                                },
                                {
                                    icon: <FaChartLine className="text-4xl text-teal-600 mx-auto mb-4" />,
                                    title: 'Progress Tracking',
                                    desc: 'Monitor your learning progress with detailed dashboards.',
                                    redirectLink: '/',
                                },
                                {
                                    icon: <FaCertificate className="text-4xl text-teal-600 mx-auto mb-4" />,
                                    title: 'Earn Certifications',
                                    desc: 'Get certified upon course completion with verifiable certificates.',
                                    redirectLink: '/',
                                },
                            ].map((feature, index) => (
                                <Link
                                    key={index}
                                    to={feature.redirectLink}
                                    aria-label={`Learn more about ${feature.title}`}
                                    className="block focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-xl"
                                >
                                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-teal-300 text-center transform transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                                        {feature.icon}
                                        <h4 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h4>
                                        <p className="text-gray-600 text-sm md:text-base">{feature.desc}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* Popular Courses */}
                    <section className="container mx-auto py-16 bg-gray-50">
                        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Explore Popular Courses</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
                            {popularCourses?.map(course => (
                                <div key={course?.id}>
                                    <CourseCard course={course} />
                                </div>
                            ))}
                        </div>
                        <div className="text-center mt-12 max-w-7xl mx-auto px-4">
                            <Link
                                to="/cource"
                                className="bg-teal-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-teal-700 transition duration-300 transform hover:-translate-y-1"
                            >
                                View All Courses
                            </Link>
                        </div>
                    </section>

                    {/* Statistics Section */}
                    <StatisticalSection studentCnt={studentCnt} instructorCnt={instructorCnt} courseCnt={courseCnt} popularCourseCnt={popularCourseCnt} />

                    {/* Admin Allowed Feedback */}
                    <AllowedFeedback isLoading={isLoading} feedbacks={feedbacks} />

                    {/* Featured Instructors Section */}
                    <section className="container mx-auto py-16 bg-gray-50">
                        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Meet Our Expert Instructors</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
                            {instructors.length === 0 ? (
                                <p className="col-span-3 text-center text-gray-500">No instructors found.</p>
                            ) : (
                                instructors.map((instructor) => (
                                    <div
                                        key={instructor.id}
                                        className="bg-white rounded-xl shadow-sm overflow-hidden transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-gray-200 hover:border-teal-100 relative group"
                                    >
                                        {/* Image with social overlay */}
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={instructor?.profile_photo || '/default-instructor.jpg'}
                                                alt={instructor.first_name || 'Instructor'}
                                                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="p-6">
                                            <div className="text-center mb-4">
                                                <h4 className="text-xl font-semibold text-gray-800 mb-1">
                                                    {instructor.first_name} {instructor.last_name}
                                                </h4>
                                                <p className="text-teal-600 font-medium">{instructor.role || "Instructor"}</p>
                                            </div>

                                            {instructor.bio && (
                                                <div className="mt-4 bg-gray-50/50 border border-gray-200 rounded-lg p-4 text-gray-700 text-sm transition-all duration-300 group-hover:border-teal-200 group-hover:bg-teal-50/30">
                                                    <div className="flex items-center text-teal-700 font-medium mb-2">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                                        </svg>
                                                        About
                                                    </div>
                                                    <p className="text-gray-600 line-clamp-3">{instructor.bio}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>

                    {/* FAQ Section (Collapsible) */}
                    <section className="container mx-auto py-16 bg-gray-50 mb-12">
                        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Frequently Asked Questions</h3>
                        <div className="max-w-3xl mx-auto space-y-4">
                            {[
                                {
                                    question: "How do I enroll in a course?",
                                    answer: "Simply sign up, browse the course catalog, and click 'Enroll' on your desired course.",
                                },
                                {
                                    question: "Are the certificates verifiable?",
                                    answer: "Yes, all certificates include a QR code for authenticity verification.",
                                },
                                {
                                    question: "Can I access courses offline?",
                                    answer: "Yes, download course materials for offline learning where available.",
                                },
                                {
                                    question: "What if I need help during a course?",
                                    answer: "Reach out to instructors via the platform or contact support for assistance.",
                                },
                            ].map((faq, index) => (
                                <div
                                    key={index}
                                    className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md"
                                >
                                    <details className="group">
                                        <summary className="flex items-center justify-between cursor-pointer">
                                            <h4 className="text-lg font-medium text-gray-700 flex items-center">
                                                <FaQuestionCircle className="text-teal-600 mr-2" />
                                                {faq.question}
                                            </h4>
                                            <FaChevronDown className="text-gray-600 group-open:rotate-180 transition-transform" />
                                        </summary>
                                        <p className="text-gray-600 mt-4">{faq.answer}</p>
                                    </details>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Subscription form */}
                    <section className="container mx-auto py-8 sm:py-12 md:py-16 bg-teal-600 text-white text-center relative overflow-hidden animate-fade-in transition-all duration-300 hover:shadow-md box-border mb-8 sm:mb-10 md:mb-12">
                        <div className="absolute inset-0 bg-opacity-20 opacity-30"></div>
                        <div className="relative z-10 px-4 sm:px-6 max-w-7xl mx-auto">
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 tracking-tight">Stay Updated with Our Newsletter</h3>
                            <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-6 md:mb-8 max-w-xs sm:max-w-sm md:max-w-xl mx-auto">
                                Subscribe to receive the latest course updates, tips, and exclusive offers.
                            </p>
                            <div className="max-w-xs sm:max-w-sm md:max-w-md mx-auto">
                                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center bg-white rounded-3xl sm:rounded-full shadow-md overflow-hidden transform transition-all duration-300 hover:shadow-lg">
                                    <div className="p-2 sm:p-3 flex justify-center sm:justify-start">
                                        <FaEnvelope className="text-teal-600 text-lg sm:text-xl" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        className="flex-1 p-2 sm:p-3 text-gray-700 focus:outline-none placeholder-gray-400 placeholder-opacity-75 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
                                        required
                                        disabled={isLoading}
                                    />
                                    <button
                                        type="submit"
                                        className={`bg-teal-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 hover:bg-teal-800 transition duration-300 transform hover:-translate-y-1 w-full sm:w-auto mt-2 sm:mt-0 rounded-3xl sm:rounded-r-full ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? 'Subscribing...' : 'Subscribe'}
                                    </button>
                                </form>
                                {successMessage && (
                                    <p className="text-sm sm:text-base mt-3 sm:mt-4 text-teal-100 animate-fade-in">{successMessage}</p>
                                )}
                                {errorMessage && (
                                    <p className="text-sm sm:text-base mt-3 sm:mt-4 text-red-100 animate-fade-in">{errorMessage}</p>
                                )}
                                <p className="text-xs sm:text-sm mt-3 sm:mt-4 opacity-80">We respect your privacy and won't share your information.</p>
                            </div>
                        </div>
                    </section>

                    {/* Contact Form Section */}
                    <section className="container mx-auto py-16 bg-gray-50 relative overflow-hidden animate-fade-in w-full">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/subtle-white-feathers.png')] opacity-10 bg-repeat"></div>
                        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Get in Touch</h3>
                        <div className="max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-md border border-gray-100 transform transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
                            <div className="flex items-center justify-center mb-8">
                                <FaEnvelope className="text-teal-600 text-4xl mr-3 transform hover:-translate-y-1 transition duration-300" />
                                <h4 className="text-3xl font-semibold text-gray-800">We'd Love to Hear from You</h4>
                            </div>
                            <div className="space-y-8">
                                <div>
                                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2 text-lg">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="Your name"
                                        className="w-full p-4 border border-gray-100 rounded-lg focus:outline-none focus:ring-4 focus:ring-teal-400/50 bg-white text-gray-700 placeholder-gray-400 placeholder-opacity-75 transition-all duration-300 hover:border-teal-500 hover:bg-teal-50/20"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2 text-lg">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="Your email"
                                        className="w-full p-4 border border-gray-100 rounded-lg focus:outline-none focus:ring-4 focus:ring-teal-400/50 bg-white text-gray-700 placeholder-gray-400 placeholder-opacity-75 transition-all duration-300 hover:border-teal-500 hover:bg-teal-50/20"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-gray-700 font-medium mb-2 text-lg">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        placeholder="Your message"
                                        rows="5"
                                        className="w-full p-4 border border-gray-100 rounded-lg focus:outline-none focus:ring-4 focus:ring-teal-400/50 bg-white text-gray-700 placeholder-gray-400 placeholder-opacity-75 transition-all duration-300 hover:border-teal-500 hover:bg-teal-50/20"
                                    ></textarea>
                                </div>
                                <button className="w-full bg-teal-600 text-white font-semibold py-4 rounded-lg shadow-md hover:bg-teal-700 transition duration-300 transform hover:-translate-y-1 flex items-center justify-center relative overflow-hidden">
                                    <span className="relative z-10">Send Message</span>
                                    <FaEnvelope className="ml-2 relative z-10" />
                                    <span className="absolute inset-0 bg-white opacity-0 hover:opacity-20 transition-opacity duration-300"></span>
                                </button>
                                <p className="text-sm text-gray-600 text-center mt-4 opacity-80">We'll get back to you within 24 hours.</p>
                            </div>
                        </div>
                    </section>

                    {/* Call to Action Section */}
                    <section className="py-12 px-6 bg-teal-600 text-white relative overflow-hidden rounded-xl">
                        <div className="max-w-6xl mx-auto text-center p-4">
                            <h2 className="text-3xl font-bold mb-4">Start Learning Journey Today!</h2>
                            <p className="text-lg mb-6">Enroll now and become a top-tier developer with expert-led courses.</p>
                            <button
                                className="bg-white text-teal-700 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 shadow-md transform transition-all duration-300 hover:-translate-y-1"
                                onClick={() => navigate('/cource')}
                            >
                                Start Learning Now
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}

export default Home;