import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Demo user for UI showcase
    setUser({ name: 'Demo User', email: 'demo@example.com' });
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Dashboard!</h1>
          <p className="text-xl text-gray-600 mb-8">
            Hello, <span className="font-semibold text-blue-600">{user.name}</span> ({user.email})
          </p>
          <div className="bg-white shadow-xl rounded-2xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Demo Account Info</h2>
            <div className="space-y-4 text-lg">
              <p><span className="font-medium">Name:</span> {user.name}</p>
              <p><span className="font-medium">Email:</span> {user.email}</p>
              <p><span className="font-medium">Member since:</span> Today (Demo)</p>
            </div>
            <button
              onClick={() => navigate('/landing')}
              className="mt-8 w-full bg-blue-600 text-white py-3 px-6 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 font-medium"
            >
              Go to Landing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

