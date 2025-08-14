import React from 'react';

const Privacy = () => {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Privacy Policy</h1>

            <p className="text-gray-700 mb-8">
                This Privacy Policy describes our policies and procedures on the collection, use and disclosure
                of your information when you use the Service and tells you about your privacy rights and how the
                law protects you.<br />
                <br />
                By using our services, you agree to the collection and use of information in accordance with this policy. Unless otherwise defined in this Privacy Policy, the terms used in this Privacy Policy have the same meanings as in our Terms and Conditions.
                Our Terms and Conditions (“Terms”) govern all use of our Service and together with the Privacy Policy constitutes your agreement with us (“agreement”).
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Interpretation and Definitions</h2>

            <h3 className="text-xl font-medium text-gray-800 mb-2">Interpretation</h3>
            <p className="text-gray-700 mb-4">
                The words of which the initial letter is capitalized have meanings defined under the following conditions.
                The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
            </p>

            <h3 className="text-xl font-medium text-gray-800 mb-2">Definitions</h3>
            <p className="text-gray-700 mb-2">For the purposes of this Privacy Policy:</p>
            <ul className="list-disc list-inside pl-5 mb-6 space-y-2 text-gray-700">
                <li>
                    <strong>Account</strong> means a unique account created for you to access our Service or parts of our Service.
                </li>
                <li>
                    <strong>Affiliate</strong> means an entity that controls, is controlled by or is under common control with a party,
                    where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote
                    for election of directors or other managing authority.
                </li>
                <li>
                    <strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to TrackAdemy.
                </li>
                <li>
                    <strong>Service</strong> refers to the website or application.
                </li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Collecting and Using Your Personal Data</h2>

            <h3 className="text-xl font-medium text-gray-800 mb-2">Types of Data Collected</h3>
            <p className="text-gray-700 mb-4">
                While using our Service, we may ask you to provide us with certain personally identifiable information
                that can be used to contact or identify you.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Use of Your Personal Data</h2>
            <p className="text-gray-700 mb-4">
                The Company may use Personal Data for the following purposes:
            </p>
            <ul className="list-disc list-inside pl-5 mb-6 space-y-2 text-gray-700">
                <li>To provide and maintain our Service</li>
                <li>To manage your Account</li>
                <li>For the performance of a contract</li>
                <li>To contact you</li>
                <li>To provide you with news and general information</li>
            </ul>

            <div className="bg-teal-200 p-6 rounded-md shadow-sm">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Contact Us</h2>
                <p className="text-gray-700 text-center">
                    If you have any questions about this Privacy Policy, you can contact us:
                    <br />
                    By email: <a href="mailto:trackademy.privacy@gmail.com" className="text-blue-600 hover:underline">trackademy.privacy@gmail.com</a>
                </p>
            </div>

        </div>
    );
};

export default Privacy;