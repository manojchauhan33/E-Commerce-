import React, { useContext, useState } from 'react';
import loginIcons from '../assest/signin.gif';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import SummaryApi from '../common';
import { toast } from 'react-toastify';
import Context from '../context';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [data, setData] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();
  const { fetchUserDetails, fetchUserAddToCart } = useContext(Context);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataResponse = await fetch(SummaryApi.signIn.url, {
      method: SummaryApi.signIn.method,
      credentials: 'include',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const dataApi = await dataResponse.json();
    if (dataApi.success) {
      toast.success(dataApi.message);
      navigate('/');
      fetchUserDetails();
      fetchUserAddToCart();
    }

    if (dataApi.error) {
      toast.error(dataApi.message);
    }
  };

  return (
    <section id="login" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 to-rose-100 px-4">
      <div className="bg-white/60 backdrop-blur-lg p-8 rounded-3xl shadow-2xl w-full max-w-md">
        <div className="flex justify-center mb-6 ">
          <img src={loginIcons} alt="login icon" className="w-24 h-24" />
        </div>

        <h2 className="text-center text-3xl font-bold text-black mb-6 drop-shadow-sm">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              value={data.email}
              onChange={handleOnChange}
              required
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 outline-none transition"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                name="password"
                value={data.password}
                onChange={handleOnChange}
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 outline-none transition pr-10"
              />
              <span
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-600 cursor-pointer text-lg"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {/* <Link
              to="/forgot-password"
              className="block text-right text-sm text-rose-600 mt-1 hover:underline"
            >
              Forgot password?
            </Link> */}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-themeColor text-white py-3 rounded-full font-semibold shadow-md transition-all duration-300 hover:bg-hover hover:scale-105"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-700">
          Don't have an account?{' '}
          <Link
            to="/sign-up"
            className="text-red-600 font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
