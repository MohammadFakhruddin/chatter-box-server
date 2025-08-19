import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import GoogleSignIn from '../Provider/GoogleSignIn';
import { Link, useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import ShowHidePassword from '../Component/ShowHidePassword';
import { AuthContext } from '../Provider/AuthContext';
import axios from 'axios';

const Register = () => {
  const { createUser, updateUser } = useContext(AuthContext);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const onSubmit = async (data) => {
    setError('');
    try {
      const result = await createUser(data.email, data.password);
      await updateUser({
        displayName: data.name,
        photoURL: data.photoURL,
      });

      const userData = {
        name: data.name,
        email: data.email,
        photoURL: data.photoURL,
        role: 'user',
      };
      await axios.post('http://localhost:5000/users', userData);

      toast.success('🎉 Registration Successful!');
      navigate(from);
    } catch (err) {
      console.error(err);
      toast.error('❌ Registration failed.');
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center text-black mb-6">Register</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Name</label>
            <input
              {...register('name', { required: true })}
              placeholder="Your name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5EEAD4] text-black"
            />
            {errors.name && <p className="text-red-600 text-sm mt-1">Name is required.</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Photo URL</label>
            <input
              {...register('photoURL', { required: true })}
              placeholder="https://your-photo-url"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5EEAD4] text-black"
            />
            {errors.photoURL && <p className="text-red-600 text-sm mt-1">Photo URL is required.</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Email</label>
            <input
              {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5EEAD4] text-black"
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">Valid email is required.</p>}
          </div>

          <ShowHidePassword register={register} errors={errors} />

          {error && <p className="text-red-600 text-sm mt-1">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#5EEAD4] text-black font-semibold py-2 rounded-lg hover:bg-black hover:text-white transition-all mt-2"
          >
            Register
          </button>

          <p className="text-center font-bold text-gray-500 my-2">OR</p>

          <GoogleSignIn />

          <p className="text-center text-gray-600 mt-4">
            Already have an account?{' '}
            <Link className="text-[#5EEAD4] font-semibold hover:text-black" to="/auth/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
