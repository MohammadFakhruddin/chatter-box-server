import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import GoogleSignIn from '../Provider/GoogleSignIn';
import { Link, useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import ShowHidePassword from '../Component/ShowHidePassword';
import { AuthContext } from '../Provider/AuthContext';

const Login = () => {
  const { signIn } = useContext(AuthContext);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || '/';

  const onSubmit = async (data) => {
    setError('');
    try {
      const result = await signIn(data.email, data.password);
      console.log(result);
      toast.success('✅ Login Successful!');
      navigate(from);
    } catch (err) {
      console.error(err);
      toast.error('❌ Login failed. Please check your credentials.');
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white shadow-2xl rounded-xl w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-black text-center mb-6">Login</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Email</label>
            <input
              {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5EEAD4] text-black"
            />
            {errors.email && <p className="text-red-600 mt-1 text-sm">Valid email is required.</p>}
          </div>

          {/* Password */}
          <ShowHidePassword register={register} errors={errors} />

          {error && <p className="text-red-600 mt-1 text-sm">{error}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 bg-[#5EEAD4] hover:bg-black hover:text-white text-black font-semibold rounded-lg transition-all"
          >
            Login
          </button>

          <p className="text-center font-semibold my-2 text-gray-500">OR</p>

          {/* Google Sign In */}
          <GoogleSignIn />

          <p className="text-center mt-4 text-gray-700">
            Don't have an account?{' '}
            <Link className="text-[#5EEAD4] font-semibold hover:text-black" to={'/auth/register'}>
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
