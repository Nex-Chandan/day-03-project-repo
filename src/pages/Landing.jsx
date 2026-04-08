import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import { submitForm } from '../utils/orders';

const Landing = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.address) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    submitForm(formData);

    const amount = 10000;
    navigate(`/payment?amount=${amount}&name=${encodeURIComponent(formData.name)}&email=${encodeURIComponent(formData.email)}&phone=${encodeURIComponent(formData.phone)}&address=${encodeURIComponent(formData.address)}`);

    setFormData({
      name: '',
      email: '',
      phone: '',
      address: ''
    });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
            Welcome to Our Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fill out the form below to get started with your purchase. Complete the payment to finalize your order.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-12 max-w-2xl mx-auto border border-white/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                error={errors.name}
                placeholder="John Doe"
              />
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                error={errors.email}
                placeholder="john@example.com"
              />
              <Input
                label="Phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                error={errors.phone}
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <Input
              label="Address"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              error={errors.address}
              placeholder="123 Main St, City, State 12345"
            />

            {/* 🔥 Interactive Button */}
            <Button
              type="submit"
              className="
                w-full px-6 py-3 rounded-xl font-semibold text-white
                bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600

                relative overflow-hidden

                transition-all duration-300 ease-in-out

                hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30
                hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700

                active:scale-95 active:shadow-inner

                focus:outline-none focus:ring-4 focus:ring-blue-400/50

                disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100

                before:absolute before:inset-0
                before:bg-white/10 before:opacity-0
                before:transition before:duration-300
                hover:before:opacity-100
              "
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                🚀 Proceed to Payment
              </span>
            </Button>

            {Object.values(errors).length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-red-800 text-sm">Please fix the errors above.</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Landing;