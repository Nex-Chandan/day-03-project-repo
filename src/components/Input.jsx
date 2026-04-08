import React from 'react';

const Input = ({ label, type = 'text', as = 'input', children, value, onChange, error, ...props }) => {

  const Tag = as === 'select' ? 'select' : 'input'; // ✅ yaha hona chahiye

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>

      <Tag
        value={value}
        onChange={onChange}
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        {...(Tag === 'input' ? { type } : {})}
        {...props}
      >
        {Tag === 'select' ? children : null}
      </Tag>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Input;