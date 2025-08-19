import React, { useState } from 'react';

const ShowHidePassword = ({ register, errors }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mb-4 relative">
      <label className="block text-gray-700 font-semibold mb-1">Password</label>
      <input
        {...register('password', { required: true })}
        type={showPassword ? 'text' : 'password'}
        placeholder="Enter your password"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5EEAD4] text-black"
      />
      {errors.password && (
        <p className="text-red-600 mt-1 text-sm">Password is required.</p>
      )}
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-9 text-[#5EEAD4] font-semibold hover:text-black transition-colors text-sm"
      >
        {showPassword ? 'Hide' : 'Show'}
      </button>
    </div>
  );
};

export default ShowHidePassword;
