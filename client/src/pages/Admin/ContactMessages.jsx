import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMessages = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get('/api/v1/contact_form/all/');
        setMessages(res.data);
      } catch (err) {
        setError('Failed to fetch contact messages.');
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  return (
    <div className="min-h-screen mt-10 bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-teal-600 px-6 py-8 justify-center items-center text-center rounded-lg mb-8">
          <h1 className="text-3xl font-bold text-white">Contact Us Message</h1>
        </div>
        {loading ? (
          <div className="flex justify-center items-center h-40 text-lg text-gray-600">Loading...</div>
        ) : error ? (
          <div className="text-red-500 text-center text-lg">{error}</div>
        ) : (
          <div className="overflow-x-auto rounded-xl shadow-lg bg-white p-4">
            <table className="min-w-full border border-gray-200 rounded-lg divide-y divide-gray-100">
              <thead className="bg-teal-600">
                <tr>
                  <th className="px-4 py-3 border-b text-left text-sm font-semibold text-white">ID</th>
                  <th className="px-4 py-3 border-b text-left text-sm font-semibold text-white">Name</th>
                  <th className="px-4 py-3 border-b text-left text-sm font-semibold text-white">Email</th>
                  <th className="px-4 py-3 border-b text-left text-sm font-semibold text-white">Phone</th>
                  <th className="px-4 py-3 border-b text-left text-sm font-semibold text-white">Message</th>
                  <th className="px-4 py-3 border-b text-left text-sm font-semibold text-white">Created At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {messages.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-6 text-gray-500">No messages found.</td>
                  </tr>
                ) : (
                  messages.map((msg, idx) => (
                    <tr key={msg.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50 hover:bg-teal-50 transition'}>
                      <td className="px-4 py-3 border-b text-gray-700">{msg.id}</td>
                      <td className="px-4 py-3 border-b text-gray-700">{msg.first_name} {msg.last_name}</td>
                      <td className="px-4 py-3 border-b text-blue-700 underline">{msg.email}</td>
                      <td className="px-4 py-3 border-b text-gray-700">{msg.phone}</td>
                      <td className="px-4 py-3 border-b text-gray-700 max-w-xs break-words">{msg.message}</td>
                      <td className="px-4 py-3 border-b text-gray-500 text-xs">{new Date(msg.created_at).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>

  );
};

export default ContactMessages; 