import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';

const Payment = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: searchParams.get('name') || '',
    email: searchParams.get('email') || '',
    phone: searchParams.get('phone') || '',
    amount: parseInt(searchParams.get('amount') || 10000)
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  // Validation
  const validateForm = useCallback(() => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/)) newErrors.email = 'Valid email is required';
    if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = '10-digit phone number is required';
    if (formData.amount < 1) newErrors.amount = 'Amount must be positive';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    document.body.appendChild(script);

    return () => {
      const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
      if (existing) document.body.removeChild(existing);
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on type
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handlePay = async () => {
    if (!validateForm()) {
      // Shake animation on errors
      const errorFields = document.querySelectorAll('[name] .border-red-500');
      errorFields.forEach(field => field.style.animation = 'shake 0.5s');
      setTimeout(() => errorFields.forEach(field => field.style.animation = ''), 500);
      return;
    }

    setLoading(true);
    try {
      if (!window.Razorpay || !razorpayLoaded) {
        alert('Payment gateway loading...');
        setLoading(false);
        return;
      }

      const options = {
        key: 'rzp_test_xxxxxxxxxxxxxxxx', // Replace with your test key
        amount: formData.amount, // in paise
        currency: 'INR',
        name: 'PaymentApp',
        description: `Secure Payment of ₹${(formData.amount / 100).toFixed(2)}`,
        image: '/vite.svg',
        handler: function (response) {
          alert('Payment Success! ID: ' + response.razorpay_payment_id);
          console.log(response);
          // Redirect or update state
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: '#6366f1'
        },
        modal: {
          ondismiss: function() {
            alert('Payment cancelled');
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment initialization failed');
    } finally {
      setLoading(false);
    }
  };

  const isValid = Object.keys(errors).length === 0 && 
    formData.name && formData.email && formData.phone.match(/^\d{10}$/);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl mx-auto mb-6 shadow-lg flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-6">
            Secure Payment
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Enter your details to complete payment with Razorpay Secure Checkout.
          </p>
          <p className="text-sm text-emerald-600 mt-4 font-medium animate-pulse">
            Test Mode - Use card: 4111 1111 1111 1111 | CVV: 111 | Exp: 12/25
          </p>
        </div>

        {/* Order Summary */}
        <div className="bg-gradient-to-r from-emerald-50 to-blue-50 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-emerald-200 mb-8 animate-slide-up">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <svg className="w-5 h-5 text-emerald-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
    </svg>
    Order Summary
  </h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Amount:</span>
              <span className="font-bold text-2xl text-emerald-600">₹{(formData.amount / 100).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>Gateway Fee:</span>
              <span>Free</span>
            </div>
            <hr className="my-2 border-gray-200" />
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span>₹{(formData.amount / 100).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Interactive Form */}
        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-white/50 animate-slide-up">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              error={errors.name}
              placeholder="Enter your full name"
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              error={errors.email}
              placeholder="your@email.com"
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              error={errors.phone}
              placeholder="10 digit mobile number"
            />
            
            {/* Pay Button */}
            <Button
              type="submit"
              onClick={handlePay}
              disabled={!isValid || loading || !razorpayLoaded}
              variant="primary"
              className={`
                w-full py-4 text-xl font-bold transform transition-all duration-300 group
                hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25
                active:scale-95 active:shadow-inner
                bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600
                focus:ring-4 focus:ring-blue-500/50
                relative overflow-hidden
                ${!isValid || loading || !razorpayLoaded ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Payment...
                </>
              ) : (
                <>
                  <svg className="w-6 h-6 inline mr-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H5a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
                  </svg>
                  Pay Securely Now ₹{(formData.amount / 100).toFixed(2)}
                </>
              )}
            </Button>
          </form>

          <p className="text-xs text-gray-500 mt-6 text-center animate-pulse">
            🔒 Razorpay Test Mode - No real charges applied
          </p>
        </div>

        {Object.keys(errors).length > 0 && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl animate-bounce">
            <p className="text-sm text-red-800">Please fix errors above to proceed!</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default Payment;

