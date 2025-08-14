import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import axios from "axios";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const [isLoggedIn, setIsLoggedIn] = useState(null);
    const [role, setRole] = useState('') // STUDENT INSTRUCTOR ADMIN
    const [email, setEmail] = useState('')
    const [firstName, setFirstName] = useState('') // Only for STUDENT and INSTRUCTOR
    const [lastName, setLastName] = useState('') // Only for STUDENT and INSTRUCTOR

    const checkRefresh = async () => {
        const refresh = localStorage.getItem('REFRESH_TOKEN');
        if (!refresh) {
            setIsLoggedIn(false);
            return false;
        }

        try {
            const res = await axios.post('/api/v1/accounts/token/refresh/', {
                refresh
            });

            if (res?.access) {
                localStorage.setItem('ACCESS_TOKEN', res.access);
                axios.defaults.headers.common['Authorization'] = `Bearer ${res.access}`;

                const decoded = jwtDecode(res?.access)
                if (decoded?.role == '1') {
                    setRole('STUDENT')
                } else if (decoded?.role == '2') {
                    setRole('INSTRUCTOR')
                } else {
                    setRole('ADMIN')
                }

                setEmail(decoded?.email || '')
                setFirstName(decoded?.first_name || '')
                setLastName(decoded?.last_name || '')

                setIsLoggedIn(true);
                return true;
            }

            localStorage.removeItem('REFRESH_TOKEN')
            setIsLoggedIn(false)
        } catch (error) {
            console.error("Token refresh failed:", error);
        }

        // Clean up if refresh fails
        axios.defaults.headers.common['Authorization'] = '';
        setIsLoggedIn(false);
        return false;
    };

    const checkAuth = async () => {
        const token = localStorage.getItem('ACCESS_TOKEN');
        if (!token) {
            setIsLoggedIn(false);
            return;
        }

        try {
            const decoded = jwtDecode(token);
            if (decoded.exp < Date.now() / 1000) {
                localStorage.removeItem('ACCESS_TOKEN')
                await checkRefresh();
            } else {
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

                if (decoded?.role == '1') {
                    setRole('STUDENT')
                } else if (decoded?.role == '2') {
                    setRole('INSTRUCTOR')
                } else {
                    setRole('ADMIN')
                }

                setEmail(decoded?.email || '')
                setFirstName(decoded?.first_name || '')
                setLastName(decoded?.last_name || '')

                setIsLoggedIn(true);
            }
        } catch (error) {
            console.error("Token validation failed:", error);
            await checkRefresh();
        }
    };

    const Login = (access, refresh) => {
        localStorage.setItem('ACCESS_TOKEN', access);
        localStorage.setItem('REFRESH_TOKEN', refresh);
        axios.defaults.headers.common['Authorization'] = `Bearer ${access}`;

        setIsLoggedIn(true)

        const decoded = jwtDecode(access)
        setEmail(decoded?.email || '')
        setFirstName(decoded?.first_name || '')

        if (decoded?.role == '1') {
            setRole('STUDENT')
            return ('/cource')
        } else if (decoded?.role == '2') {
            setRole('INSTRUCTOR')
            return ('/instructor/cource-management/create-cource')
        } else {
            setRole('ADMIN')
            return ('/admin/instructor-access')
        }
    };

    const Logout = () => {
        const confirm = window.confirm('Do you want to logout..?')
        if (!confirm) {
            return false
        }
        localStorage.removeItem('ACCESS_TOKEN');
        localStorage.removeItem('REFRESH_TOKEN');
        axios.defaults.headers.common['Authorization'] = '';
        setRole('')
        setFirstName('')
        setLastName('')
        setEmail('')
        setIsLoggedIn(false);
        return true
    };

    useEffect(() => {
        axios.defaults.baseURL = import.meta.env.VITE_API_URL;
        checkAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ isLoggedIn, role, email, firstName, lastName, Login, Logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;