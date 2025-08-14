import React, { useState, useRef, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserCircle, FaSearch } from 'react-icons/fa';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import user1 from '../../assets/user1.jpeg';

const Header = () => {
    const { isLoggedIn, Logout, role, firstName, email } = useContext(AuthContext);
    const [profileImageUrl, setProfileImageUrl] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggedIn) {
            return;
        }
        const fetchImageUrl = async () => {
            if (role == "ADMIN") return;
            try {
                const res = await axios.get(`/api/v1/accounts/profile-photo/?email=${email}`);
                if (res.status === 200) {
                    let url = res.data.profile_photo_url;
                    setProfileImageUrl(url);
                }
            } catch (error) {
                console.error("Error fetching profile image:", error);
                setProfileImageUrl('');
            }
        };
        fetchImageUrl();
    }, [isLoggedIn]);

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [openSubMenu, setOpenSubMenu] = useState(null);
    const dropdownRef = useRef(null);

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
        setOpenSubMenu(null);
    };

    const handleLogout = () => {
        const res = Logout();
        if (res) {
            navigate('/login')
        }
        setShowDropdown(false);
        closeMobileMenu();
    };

    const handleDropdownToggle = () => {
        setShowDropdown((prev) => !prev);
    };

    const toggleSubMenu = (to) => {
        setOpenSubMenu(openSubMenu === to ? null : to);
    };

    const handleClickOutside = (e) => {
        if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setShowDropdown(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
            closeMobileMenu();
        }
    };

    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Navigation links configuration
    const navLinks = [
        { to: "/", text: "Home", show: true },
        { to: "/cource", text: "Courses", show: true },
        {
            to: "/student/contact-us",
            text: "Contact Us",
            show: isLoggedIn && role === 'STUDENT'
        },
        {
            to: "/student/assesment",
            text: "Assesment",
            show: isLoggedIn && role === 'STUDENT'
        },
        {
            to: "/instructor/cource-management/create-cource",
            text: "Manage Course",
            show: isLoggedIn && role === 'INSTRUCTOR'
        },
        {
            to: '/instructor/assesment-management/create-quize',
            text: 'Manage Quize',
            show: isLoggedIn && role === 'INSTRUCTOR'
        },
        {
            to: "/admin/instructor-access",
            text: (
                <>
                    Manage Pages
                    <svg
                        className="w-4 h-4 ml-1 inline-block text-gray-500"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </>
            ),
            show: isLoggedIn && role === "ADMIN",
            children: [
                { to: "/admin/instructor-access", text: "Manage Instructors" },
                { to: "/admin/user-feedback", text: "Feedback Page" },
                { to: "/admin/popular-courses", text: "Popular Courses" },
                { to: "/admin/contact-us-messages", text: "Contact Us Messages" }
            ]
        }
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 bg-white text-gray-800 shadow-lg z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link
                            to="/"
                            className="text-2xl font-extrabold text-gray-600 tracking-tight hover:text-teal-600 transition-colors"
                        >
                            TrackAdemy
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6" ref={dropdownRef}>
                        {/* Search Bar */}
                        <form onSubmit={handleSearch} className="relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search courses..."
                                className="pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-600 text-sm w-64 transition-all"
                            />
                            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                        </form>

                        {/* Navigation Links */}
                        <div className="flex items-center space-x-2">
                            {navLinks.map((link) => (
                                link.show && (
                                    <div key={link.to} className="relative">
                                        {link.children ? (
                                            <>
                                                <button
                                                    onClick={() => toggleSubMenu(link.to)}
                                                    className="flex items-center text-gray-600 hover:text-teal-600 px-3 py-2 text-sm font-medium transition-colors"
                                                    aria-expanded={openSubMenu === link.to}
                                                    aria-haspopup="true"
                                                >
                                                    {link.text}
                                                </button>
                                                {openSubMenu === link.to && (
                                                    <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-100">
                                                        {link.children.map((child) => (
                                                            <Link
                                                                key={child.to}
                                                                to={child.to}
                                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-teal-600 hover:text-white transition-colors rounded-md mx-1"
                                                                onClick={() => setOpenSubMenu(null)}
                                                            >
                                                                {child.text}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <Link
                                                to={link.to}
                                                className="text-gray-600 hover:text-teal-600 px-3 py-2 text-sm font-medium transition-colors"
                                            >
                                                {link.text}
                                            </Link>
                                        )}
                                    </div>
                                )
                            ))}
                        </div>

                        {/* User Actions */}
                        <div className="flex items-center ml-4">
                            {isLoggedIn && email ? (
                                <div className="relative flex flex-col items-center">
                                    <div className="flex items-center">
                                        {role == 'STUDENT' || role == 'INSTRUCTOR' ? (
                                            <>
                                                <img
                                                    src={profileImageUrl || null}
                                                    alt="Profile"
                                                    className="w-10 h-10 rounded-full object-cover border broder-teal-600 hover:border-teal-800 transition-colors"
                                                    onClick={handleDropdownToggle}
                                                    onError={e => { e.target.onerror = null; e.target.src = user1; }}
                                                />
                                                <span
                                                    className="ml-2 text-teal-800 font-medium text-sm cursor-pointer"
                                                    onClick={handleDropdownToggle}
                                                >
                                                    {firstName.toUpperCase() || role}
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <FaUserCircle className="text-3xl text-teal-600 hover:text-teal-800 transition-colors" onClick={handleDropdownToggle} />
                                                <span
                                                    className="ml-2 text-teal-800 font-medium text-sm cursor-pointer"
                                                    onClick={handleDropdownToggle}
                                                >
                                                    {firstName.toUpperCase() || role}
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    {showDropdown && (
                                        <div
                                            ref={dropdownRef}
                                            className="absolute right-0 top-12 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-100"
                                        >
                                            {role === 'STUDENT' && (
                                                <button
                                                    onClick={() => navigate('/student/student-dashboard')}
                                                    className="block w-full px-4 py-2 text-left text-gray-800 hover:bg-gray-100 transition-colors"
                                                >
                                                    Dashboard
                                                </button>
                                            )}
                                            <button
                                                onClick={handleLogout}
                                                className="block w-full px-4 py-2 text-left text-gray-800 hover:bg-gray-100 transition-colors"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <Link
                                    to="/login"
                                    className="text-white bg-teal-600 hover:bg-teal-800 px-4 py-2 rounded-md text-sm font-medium transition-colors"
                                >
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMobileMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-teal-600 hover:text-teal-800 focus:outline-none transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white shadow-lg pb-4">
                    <div className="px-4 pt-2 pb-3 space-y-2">
                        {/* Mobile Search */}
                        <form onSubmit={handleSearch} className="mb-3">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search courses..."
                                    className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                                />
                                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                            </div>
                        </form>

                        {/* Mobile Navigation Links */}
                        <div className="space-y-1">
                            {navLinks.map((link) => (
                                link.show && (
                                    <div key={link.to}>
                                        {link.children ? (
                                            <>
                                                <button
                                                    onClick={() => toggleSubMenu(link.to)}
                                                    className="flex items-center justify-between w-full px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-teal-600 transition-colors"
                                                    aria-expanded={openSubMenu === link.to}
                                                >
                                                    <span>Manage Pages</span>
                                                    <svg
                                                        className={`w-4 h-4 ml-1 text-gray-500 transform transition-transform ${openSubMenu === link.to ? 'rotate-180' : ''}`}
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </button>
                                                {openSubMenu === link.to && (
                                                    <div className="pl-4">
                                                        {link.children.map((child) => (
                                                            <Link
                                                                key={child.to}
                                                                to={child.to}
                                                                onClick={closeMobileMenu}
                                                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-teal-600 hover:text-white transition-colors mx-1"
                                                            >
                                                                {child.text}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <Link
                                                key={link.to}
                                                to={link.to}
                                                onClick={closeMobileMenu}
                                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-teal-600 transition-colors"
                                            >
                                                {link.text}
                                            </Link>
                                        )}
                                    </div>
                                )
                            ))}
                        </div>

                        {/* Mobile User Actions */}
                        <div className="pt-2 border-t border-gray-200">
                            {isLoggedIn ? (
                                <div className="flex items-center justify-between px-3 py-2">
                                    <div className="flex items-center">
                                        <FaUserCircle className="text-2xl text-teal-600" />
                                        <span className="ml-2 text-sm font-medium text-gray-700">
                                            {role || "User"}
                                        </span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <Link
                                    to="/login"
                                    onClick={closeMobileMenu}
                                    className="block w-full text-center px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-800 transition-colors"
                                >
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Header;