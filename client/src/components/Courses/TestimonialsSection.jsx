import React from 'react';
import pic1 from '../../assets/pic1.jpg';
import pic2 from '../../assets/pic2.jpg';
import pic3 from '../../assets/pic3.jpg';

const TestimonialsSection = () => {
    const testimonials = [
        {
            initials: "JS",
            name: "A k Singh",
            role: "Software Engineer at Tech Co.",
            quote: "The DSA course helped me crack interviews at top tech companies. The structured approach and practice problems were exactly what I needed.",
            color: "green",
            img: pic1
        },
        {
            initials: "AP",
            name: "Anjali Patel",
            role: "Full Stack Developer",
            quote: "I transitioned from a non-tech role to development after completing the Web Development course. The hands-on projects were invaluable.",
            color: "blue",
            img: pic2
        },
        {
            initials: "RK",
            name: "Raj Kumar",
            role: "Data Scientist",
            quote: "The Machine Learning course provided a perfect balance of theory and practical implementation. I'm now confidently building ML models for my company.",
            color: "purple",
            img: pic3
        }
    ];

    return (
        <div className="mt-16 w-full no-horizontal-scroll">
            <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
                Student Success Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                {testimonials.map((testimonial, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-xl shadow-sm transform hover:-translate-y-1 transition-all duration-300 ease-in-out hover:shadow-md border border-gray-100 relative overflow-hidden w-full"
                    >
                        <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full bg-${testimonial.color}-100 opacity-70`}></div>
                        <div className="flex flex-col sm:flex-row items-center mb-6">
                            <div className="w-full sm:w-1/2 flex items-center justify-center">
                                <img
                                    src={testimonial.img}
                                    alt={`${testimonial.name}'s avatar`}
                                    className={`w-20 h-20 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-${testimonial.color}-200 shadow-sm`}
                                />
                            </div>
                            <div className="w-full sm:w-1/2 flex flex-col justify-center sm:ml-4 mt-4 sm:mt-0">
                                <h3 className="font-semibold text-lg text-center sm:text-left text-gray-800">{testimonial.name}</h3>
                                <p className="text-sm text-gray-600 text-center sm:text-left">{testimonial.role}</p>
                            </div>
                        </div>
                        <p className="text-gray-600 italic relative z-10 mb-4">
                            "{testimonial.quote}"
                        </p>
                        <div className="mt-4 text-yellow-400 flex">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className="text-lg">★</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TestimonialsSection;