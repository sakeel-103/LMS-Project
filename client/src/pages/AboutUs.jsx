import React from 'react';

const AboutUs = () => {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">About TrackAdemy</h1>

            <p className="text-gray-700 mb-8 text-center">
                Empowering learners worldwide with accessible, high-quality education.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Our Mission</h2>
            <p className="text-gray-700 mb-6">
                At TrackAdemy, we believe education should be accessible to everyone, everywhere.
                We're committed to breaking down barriers to learning by providing affordable,
                high-quality courses that help people gain practical skills for today's workforce.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Our Story</h2>
            <p className="text-gray-700 mb-6">
                Founded in 2025 by our team of Design Esthetics, TrackAdemy began as a small
                platform offering coding courses. Today, we've grown to serve over 1 million learners
                across 190 countries, with courses ranging from business and technology to creative arts.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Mission</h2>
            <ul className="list-disc list-inside pl-5 mb-6 space-y-2 text-gray-700">
                <li><strong>Practical Focus:</strong> Courses designed with real-world application in mind</li>
                <li><strong>Expert Instructors:</strong> Industry professionals with proven experience</li>
                <li><strong>Flexible Learning:</strong> Study at your own pace, on any device</li>
                <li><strong>Career Impact:</strong> Skills that translate directly to job opportunities</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Our Team</h2>
            <p className="text-gray-700 mb-6">
                TrackAdemy is powered by a diverse team from our company. We are frontend and backend support specialists, united by our passion for making learning accessible to everyone.
            </p>

            <div className="bg-teal-200 p-6 rounded-md shadow-sm">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Join Our Community</h2>
                <p className="text-gray-700 text-center">
                    Start learning today or reach out to learn more about our programs:
                    <br />
                    <strong>Email:</strong> <a href="mailto:trackademy.aboutus@gmail.com" className="text-blue-600 hover:underline">trackademy.aboutus@gmail.com</a>
                </p>
            </div>

        </div>
    );
};

export default AboutUs;