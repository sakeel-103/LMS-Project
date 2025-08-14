import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import ResetPassword from "../pages/Auth/ResetPassword";
import VerifyEmail from "../pages/Auth/VerifyEmail";
import Cource from "../pages/Cource";
import ContactUs from "../pages/ContactUs";
import ProtectedRouter from "./ProtectedRouter";
import ExploreCource from "../pages/student/ExploreCource";
import ProtectedInstructor from "./ProtectedInstructor";
import CourceManagement from "../pages/instructor/CourceManagement";
import BrowseCourse from "../pages/instructor/BrowseCourse";
import CreateCource from "../pages/instructor/CreateCource";
import UploadMaterials from "../pages/instructor/UploadMaterials";
import ProtectedAdmin from "./ProtectedAdmin";
import InstructorAccess from "../pages/Admin/InstructorAccess";
import Layout from "../components/layout/Layout";
import Privacy from "../pages/Privacy";
import AboutUs from "../pages/AboutUs";
import AssesmentManagement from "../pages/Assesment/Instructor/AssesmentManagement";
import CreateQuize from "../pages/Assesment/Instructor/CreateQuize";
import Assesment from "../pages/Assesment/Student/Assesment";
import Quize from "../pages/Assesment/Student/Quize";
import StudentDashboard from "../pages/student/StudentDashboard";
import ExistingQuize from "../pages/Assesment/Instructor/ExistingQuize";
import CreateQuestion from "../pages/Assesment/Instructor/CreateQuestion";
import LiveClasses from "../pages/instructor/LiveClasses";
import QuizeResult from "../pages/Assesment/Student/QuizeResult";
import MessagesForm from "../pages/Admin/MessagesForm";
import ErrorPage from "../pages/ErrorPage";
import FeedbackForm from "../pages/student/feedbackForm";
import PopularCourses from "../pages/Admin/PopularCourses";
import UserFeedback from "../pages/Admin/UserFeedback";
import ContactMessages from '../pages/Admin/ContactMessages';
const router = createBrowserRouter([
    {
        path: '',
        element: <Layout />,
        errorElement: <ErrorPage />,
        children: [
            {
                path: '/',
                element: <Home />,
            },
            {
                path: '/login',
                element: <Login />,
            },
            {
                path: '/register',
                element: <Register />,
            },
            {
                path: '/forgot-password',
                element: <ForgotPassword />,
            },
            {
                path: '/reset-password',
                element: <ResetPassword />,
            },
            {
                path: '/verify-email',
                element: <VerifyEmail />,
            },
            {
                path: '/cource',
                element: <Cource />,
            },
            {
                path: '/privacy',
                element: <Privacy />,
            },
            {
                path: '/about-us',
                element: <AboutUs />,

            },
            {
                path: '/student',
                element: <ProtectedRouter />,
                children: [
                    {
                        path: 'contact-us',
                        element: <ContactUs />
                    },
                    {
                        path: 'explore-cource/:id',
                        element: <ExploreCource />,
                    },
                    {
                        path: 'assesment',
                        element: <Assesment />
                    },
                    {
                        path: 'quize/:id',
                        element: <Quize />
                    },
                    {
                        path: 'student-dashboard',
                        element: <StudentDashboard />
                    },
                    {
                        path: 'quize-result/:id',
                        element: <QuizeResult />
                    },
                    {
                        path: 'course-feedback/:id',
                        element: <FeedbackForm />
                    },
                ]
            },
            {
                path: '/instructor',
                element: <ProtectedInstructor />,
                children: [
                    {
                        path: 'cource-management',
                        element: <CourceManagement />,
                        children: [
                            {
                                path: 'browse-courses',
                                element: < BrowseCourse />,
                            },
                            {
                                path: 'create-cource',
                                element: <CreateCource />,
                            },
                            {
                                path: 'upload-materials',
                                element: <UploadMaterials />,
                            },
                            {
                                path: 'live-classes',
                                element: <LiveClasses />,
                            },
                        ]
                    },
                    {
                        path: 'assesment-management',
                        element: <AssesmentManagement />,
                        children: [
                            {
                                path: 'create-quize',
                                element: <CreateQuize />
                            },
                            {
                                path: 'existing-quize',
                                element: <ExistingQuize />,
                            },
                            {
                                path: 'create-question',
                                element: <CreateQuestion />
                            }
                        ]
                    }
                ]
            },
            {
                path: '/admin',
                element: <ProtectedAdmin />,
                children: [
                    {
                        path: 'instructor-access',
                        element: <InstructorAccess />
                    },
                    {
                        path: 'popular-courses',
                        element: <PopularCourses />
                    },
                    {
                        path: 'contact-messages',
                        element: <MessagesForm />
                    },
                    {
                        path: 'user-feedback',
                        element: <UserFeedback />
                    },
                    {
                        path: 'contact-us-messages',
                        element: <ContactMessages />
                    }
                ]
            }
        ]
    }

])

export default router