import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";

const StudentDashboard = () => {
    const { email, firstName, lastName } = useContext(AuthContext)

    const [profileImageUrl, setProfileImageUrl] = useState(null);

    useEffect(() => {
        const fetchImageUrl = async () => {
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
    }, []);

    const handleProfileImageChange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        if (file) {
            reader.onloadend = () => {
                setProfileImageUrl(reader.result);
                localStorage.setItem("studentProfileImage", reader.result);
            };
            reader.readAsDataURL(file);
        }
    };


    const menuItems = [
        // "Dashboard",
        "Payment Info",
        "Courses",
        // "Result"
    ];

    return (
        <div className="min-h-screen flex bg-[#f3f4f6] font-sans">
            {/* Sidebar */}
            <aside className="w-64 min-h-screen bg-gradient-to-b from-teal-600 to-teal-700 text-white px-6 py-8 rounded-r-3xl shadow-lg flex flex-col items-center">
                <div className="mb-8">
                    <label htmlFor="profile-upload" className="cursor-pointer">
                        <div className="bg-white rounded-full p-3 shadow">
                            <img
                                src={profileImageUrl || "/logo.png"}
                                alt="Profile"
                                className="w-20 h-20 rounded-full object-cover"
                            />
                        </div>
                    </label>
                    <input
                        id="profile-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleProfileImageChange}
                        className="hidden"
                    />
                    <p className="text-sm mt-2 text-white/80">Upload Profile</p>
                </div>

                <nav className="space-y-4 w-full">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            className={`w-full text-left px-5 py-3 rounded-lg text-sm font-medium hover:bg-white hover:text-teal-700 transition duration-300 ${item === "Dashboard"
                                ? "bg-white text-teal-700 font-semibold shadow-md"
                                : ""
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-10">
                {/* Welcome Header */}
                <div className="bg-white shadow-md rounded-2xl p-6 mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-teal-700">{`${firstName} ${lastName}`}</h1>
                        <p className="text-gray-500 mt-1">Always stay updated in your student portal</p>
                    </div>
                </div>

                {/* Finance & Courses */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Finance */}
                    <div className="bg-white p-6 rounded-2xl shadow-md">
                        <h2 className="text-xl font-bold text-teal-600 mb-4">User's Detail</h2>
                        <div className="grid grid-cols-3 gap-6 text-center">
                        </div>
                    </div>

                    {/* Courses */}
                    <div className="bg-white p-6 rounded-2xl shadow-md">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-teal-600">Enrolled Courses</h2>
                        </div>
                        <ul className="space-y-4">
                        </ul>
                    </div>
                </div>

                {/* Instructors and Notices */}
                <div className="bg-white mt-10 p-6 rounded-2xl shadow-md">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-teal-600">Course Instructors</h2>
                        {/* <button className="text-teal-600 hover:underline">See all</button> */}
                    </div>

                    <div className="flex gap-4 mb-6">
                        <img
                            src="#"
                            alt="Instructor"
                            className="w-12 h-12 rounded-full border-2 border-teal-500"
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                            <h3 className="font-semibold text-gray-800 mb-1">Prelim payment due:</h3>
                            <p className="text-gray-600 text-sm mb-2">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            </p>
                            <button className="text-teal-600 text-sm hover:underline">
                                See more
                            </button>
                        </div>

                        <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                            <h3 className="font-semibold text-gray-800 mb-1">Exam schedule:</h3>
                            <p className="text-gray-600 text-sm mb-2">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            </p>
                            <button className="text-teal-600 text-sm hover:underline">
                                See more
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;
