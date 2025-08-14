import Loading from './Loading'
import { FaStar } from 'react-icons/fa'

const AllowedFeedback = ({ isLoading, feedbacks }) => {
    if (isLoading) {
        return <Loading />
    }

    return (
        <div>
            <section className="container mx-auto py-8 bg-gray-50 mt-8">
                <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">What Our Learners Say</h3>
                <div className="relative max-w-7xl mx-auto px-4">
                    <div className="flex overflow-x-auto pb-6 -mx-4 px-4">
                        <div className="flex space-x-6 flex-nowrap min-w-max">
                            {feedbacks?.map(feedback => (
                                <div
                                    key={feedback?.id}
                                    className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-80 flex-shrink-0 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                                >
                                    <img
                                        src={feedback?.user_profile_image}
                                        alt={feedback?.user_name}
                                        className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                                    />
                                    <div className="flex justify-center mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar
                                                key={i}
                                                className={`${i < feedback?.rating ? 'text-yellow-400' : 'text-gray-300'} text-sm`}
                                            />
                                        ))}
                                    </div>
                                    <p className="text-gray-600 mb-4 italic">"{feedback?.feedback}"</p>
                                    <h4 className="text-lg font-medium text-gray-700">{feedback?.user_name}</h4>
                                    <p className="text-gray-600">{feedback?.course_title}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AllowedFeedback