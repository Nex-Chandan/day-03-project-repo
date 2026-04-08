import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // No auth for demo - redirect to landing
    navigate('/landing');
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo UI only
    navigate('/landing');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-2xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Demo Signup (Disabled)
          </h2>
          <p className="text-center text-gray-500 mt-2">Redirecting to demo...</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            required
          />
          <Button type="submit" className="w-full">
            Go to Demo
          </Button>
        </form>
        <div className="text-center">
          <Link to="/landing" className="text-blue-600 hover:text-blue-500 font-medium">
            Go to Landing Page
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;

