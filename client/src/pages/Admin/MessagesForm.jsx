import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MessagesForm = () => {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [reply, setReply] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    // Helper function to format dates
    const formatDate = (dateString) => {
        if (!dateString) return 'No date';
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return 'Invalid date';
            return date.toLocaleDateString();
        } catch (error) {
            return 'Invalid date';
        }
    };

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await axios.get('/api/contact/all/');
                console.log('Raw messages data:', response.data);
                const mapped = response.data.map(msg => ({
                    ...msg,
                    id: msg.id,
                    firstName: msg.first_name,
                    lastName: msg.last_name,
                    countryCode: msg.country_code,
                    createdAt: msg.created_at,
                }));
                console.log('Mapped messages:', mapped);
                setMessages(mapped);
            } catch (error) {
                console.error('Error fetching messages:', error);
            }
        };
        fetchMessages();
    }, []);

    const handleReply = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            const response = await axios.post(`/api/messages/${selectedMessage.id}/reply`, {
                messageId: selectedMessage.id,
                reply,
            });

            if (response.status === 200) {
                setSubmitStatus({ type: 'success', message: 'Reply sent successfully!' });
                setReply('');
                setSelectedMessage(null);
            } else {
                setSubmitStatus({ type: 'error', message: 'Failed to send reply. Please try again.' });
            }
        } catch (error) {
            setSubmitStatus({ type: 'error', message: 'Network error. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (messageId) => {
        if (!window.confirm('Are you sure you want to delete this message? This action cannot be undone.')) {
            return;
        }

        console.log('Selected message object:', selectedMessage);
        console.log('Message ID to delete:', messageId);

        try {
            console.log('Attempting to delete message with ID:', messageId);
            const response = await axios.delete(`/api/contact/${messageId}/`);
            console.log('Delete response:', response);
            if (response.status === 204) {
                setSubmitStatus({ type: 'success', message: 'Message deleted successfully!' });
                setSelectedMessage(null);
                // Refresh the messages list
                const updatedMessages = messages.filter(msg => msg.id !== messageId);
                setMessages(updatedMessages);
            } else {
                setSubmitStatus({ type: 'error', message: 'Failed to delete message. Please try again.' });
            }
        } catch (error) {
            console.error('Delete error details:', error);
            console.error('Error response:', error.response);
            setSubmitStatus({ type: 'error', message: `Network error: ${error.message}` });
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 text-gray-900 p-6 lg:p-8 pt-24">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8 border-2 border-teal-600 rounded-lg p-6 bg-teal-600 text-center shadow">
                    <h1 className="text-4xl font-extrabold text-white tracking-tight">Admin Message Center</h1>
                </div>

                {/* Messages List */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <h2 className="text-xl lg:text-2xl font-semibold text-teal-800 mb-4">Student Inquiries</h2>
                    {messages.length === 0 ? (
                        <p className="text-gray-600">No messages to display at this time.</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-teal-500 cursor-pointer transition-all duration-200"
                                    onClick={() => setSelectedMessage(msg)}
                                >
                                    <p className="font-medium text-gray-900">{msg.firstName} {msg.lastName}</p>
                                    <p className="text-sm text-gray-600">Email: {msg.email}</p>
                                    <p className="text-sm text-gray-600">Date: {formatDate(msg.createdAt)}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Reply Section */}
                {selectedMessage && (
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl lg:text-2xl font-semibold text-gray-800">Respond to {selectedMessage.firstName} {selectedMessage.lastName}</h2>
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => handleDelete(selectedMessage.id)}
                                    className="text-sm text-red-600 hover:text-red-800 transition-colors"
                                >
                                    Delete Message
                                </button>
                                <button
                                    onClick={() => setSelectedMessage(null)}
                                    className="text-sm text-teal-600 hover:text-teal-800 transition-colors"
                                >
                                    Back to List
                                </button>
                            </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg mb-6">
                            <p className="text-gray-900"><strong>Message:</strong> {selectedMessage.message}</p>
                            <p className="text-sm text-gray-600 mt-2">From: {selectedMessage.email}</p>
                            <p className="text-sm text-gray-600">Phone: {selectedMessage.countryCode} {selectedMessage.phone}</p>
                            <p className="text-sm text-gray-600">Date: {formatDate(selectedMessage.createdAt)}</p>
                        </div>

                        <form onSubmit={handleReply} className="space-y-6">
                            <div>
                                <label htmlFor="reply" className="block text-sm font-medium text-gray-700 mb-2">
                                    Your Response
                                </label>
                                <textarea
                                    id="reply"
                                    value={reply}
                                    onChange={(e) => setReply(e.target.value)}
                                    placeholder="Type your response here..."
                                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-gray-900 h-40 resize-none"
                                    required
                                />
                            </div>

                            {submitStatus && (
                                <div className={`p-3 rounded-md ${submitStatus.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                    {submitStatus.message}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition-all duration-200 font-semibold ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isSubmitting ? 'Sending...' : 'Send Response'}
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MessagesForm;