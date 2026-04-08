import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Static admin credentials
  const adminCredentials = { email: 'admin@company.com', password: 'admin123' };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email !== adminCredentials.email || password !== adminCredentials.password) {
      setError('Invalid admin credentials');
      return;
    }
    setLoading(true);
    // Simulate login delay
    setTimeout(() => {
      // Could store in localStorage if needed, but static for now
      navigate('/admin-dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-2xl border">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Admin Login</h2>
          <p className="text-gray-600">Enter admin credentials to access dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Admin Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@company.com"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="admin123"
          />
          {error && <p className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">{error}</p>}
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Signing in...' : 'Login'}
          </Button>
        </form>
        <p className="text-xs text-gray-500 text-center">
          Demo: admin@company.com / admin123
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;

