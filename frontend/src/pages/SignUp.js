import React, { useState } from 'react';
import loginIcons from '../assest/signin.gif';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import imageTobase64 from '../helpers/imageTobase64';
import SummaryApi from '../common';
import { toast } from 'react-toastify';

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [data, setData] = useState({
    email: "",
    phone: "",
    password: "",
    name: "",
    confirmPassword: "",
    profilePic: "",
    address: "",
  });

  const navigate = useNavigate();

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUploadPic = async (e) => {
    const file = e.target.files[0];
    const imagePic = await imageTobase64(file);
    setData((prev) => ({ ...prev, profilePic: imagePic }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (data.password === data.confirmPassword) {
      const dataResponse = await fetch(SummaryApi.signUP.url, {
        method: SummaryApi.signUP.method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });

      const dataApi = await dataResponse.json();

      if (dataApi.success) {
        toast.success(dataApi.message);
        navigate("/login");
      }

      if (dataApi.error) {
        toast.error(dataApi.message);
      }
    } else {
      toast.error("Please check password and confirm password");
    }
  };

  return (
    <section className='min-h-screen flex items-center justify-center bg-gradient-to-tr from-rose-100 to-pink-200 px-4 py-10'>
      <div className='bg-white/60 backdrop-blur-xl p-8 rounded-3xl shadow-2xl w-full max-w-md'>
        <div className='flex justify-center mb-4 relative'>
          <div className='w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md relative'>
            <img
              src={data.profilePic || loginIcons}
              alt='Profile'
              className='w-full h-full object-cover'
            />
            <label className='absolute bottom-0 w-full bg-white/70 text-center text-xs py-1 cursor-pointer hover:bg-rose-100 transition-all'>
              Upload Photo
              <input type='file' onChange={handleUploadPic} className='hidden' />
            </label>
          </div>
        </div>

        <h2 className='text-center text-3xl font-bold text-black mb-6'>Create Account</h2>

        <form onSubmit={handleSubmit} className='space-y-4'>
          {/* Name */}
          <div>
            <label className='block text-sm font-medium mb-1'>Name</label>
            <input
              type='text'
              placeholder='Let us know your name...'
              name='name'
              value={data.name}
              onChange={handleOnChange}
              required
              className='w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 outline-none'
            />
          </div>

          {/* Email */}
          <div>
            <label className='block text-sm font-medium mb-1'>Email</label>
            <input
              type='email'
              placeholder='Drop your mail here...'
              name='email'
              value={data.email}
              onChange={handleOnChange}
              required
              className='w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 outline-none'
            />
          </div>

          {/* Phone */}
          <div>
            <label className='block text-sm font-medium mb-1'>Mobile Number</label>
            <input
              type='tel'
              placeholder='Enter mobile number..'
              name='phone'
              value={data.phone}
              onChange={handleOnChange}
              required
              className='w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 outline-none'
            />
          </div>

          {/* Address */}
          <div>
            <label className='block text-sm font-medium mb-1'>Address</label>
            <textarea
              placeholder='House No, Street, Landmark, City, Pincode...'
              name='address'
              value={data.address}
              onChange={handleOnChange}
              required
              className='w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 outline-none resize-none h-28'
            />
          </div>

          {/* Password */}
          <div>
            <label className='block text-sm font-medium mb-1'>Password</label>
            <div className='relative'>
              <input
                type={showPassword ? "text" : "password"}
                placeholder='Enter password'
                value={data.password}
                name='password'
                onChange={handleOnChange}
                required
                className='w-full p-3 pr-10 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 outline-none'
              />
              <span
                className='absolute top-1/2 right-3 -translate-y-1/2 text-xl text-gray-600 cursor-pointer'
                onClick={() => setShowPassword(prev => !prev)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className='block text-sm font-medium mb-1'>Confirm Password</label>
            <div className='relative'>
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder='Repeat it to confirm...'
                value={data.confirmPassword}
                name='confirmPassword'
                onChange={handleOnChange}
                required
                className='w-full p-3 pr-10 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 outline-none'
              />
              <span
                className='absolute top-1/2 right-3 -translate-y-1/2 text-xl text-gray-600 cursor-pointer'
                onClick={() => setShowConfirmPassword(prev => !prev)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type='submit'
              className="w-40 bg-[#7393B3] text-white py-3 text-sm rounded-full font-medium shadow-md transition-all duration-300 hover:bg-[#6082B6] hover:scale-105"
            >
              Sign Up
            </button>
          </div>
        </form>

        <p className='text-center mt-6 text-sm text-gray-700'>
          Already have an account?{' '}
          <Link
            to="/login"
            className='text-red-600 font-semibold hover:underline'
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default SignUp;
