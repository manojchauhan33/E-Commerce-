import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';
import { MdEmail, MdPhone } from 'react-icons/md';
import { HiLocationMarker } from 'react-icons/hi';
import { RiUserFollowLine } from "react-icons/ri";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      e.target.reset();
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-rose-100 py-20 px-4 md:px-24">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-5xl font-extrabold text-black mb-4 text-center drop-shadow-lg">Contact Us</h2>
        <p className="text-lg text-gray-700 text-center mb-12 max-w-2xl mx-auto">
          Have questions or feedback? We’d love to hear from you!
        </p>

        {isSubmitted && (
          <div className="mb-6 text-center">
            <p className="text-green-700 font-semibold bg-green-100 border border-green-300 py-2 px-5 rounded shadow inline-block animate-bounce">
              ✅ Message Sent Successfully!
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/40 backdrop-blur-xl p-10 rounded-3xl shadow-lg border border-rose-100 space-y-6 transition duration-300 hover:shadow-xl"
          >
            <div>
              <label className="block mb-2 font-semibold text-gray-800">Name</label>
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-400 focus:outline-none transition-all"
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold text-gray-800">Email</label>
              <input
                type="email"
                required
                placeholder="Your Email"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-400 focus:outline-none transition-all"
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold text-gray-800">Message</label>
              <textarea
                rows="5"
                required
                placeholder="Write your message..."
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-400 focus:outline-none transition-all"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-themeColor text-white font-semibold py-3 rounded-full shadow-md hover:bg-hover transition-all"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="space-y-10 text-gray-800 px-2 lg:px-6">
            <div className="flex items-start space-x-4">
              <MdEmail size={30} className="text-themeColor mt-1" />
              <div>
                <h4 className="text-2xl font-semibold mb-1">Reach Us</h4>
                <p>Email: <a href="mailto:manojchauhan9963@gmail.com" className="text-rose-600 hover:underline">manojchauhan9963@gmail.com</a></p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <MdPhone size={30} className="text-themeColor mt-1" />
              <div>
                <h4 className="text-2xl font-semibold mb-1">Call Us</h4>
                <p>Phone: <a href="tel:+918057637365" className="text-rose-600 hover:underline">+91 80576 37365</a></p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <HiLocationMarker size={30} className="text-themeColor mt-1" />
              <div>
                <h4 className="text-2xl font-semibold mb-1">Visit Us</h4>
                <p>
                  M'AME Fragrances, Town area Building,<br />
                  Pithoragarh, Uttarakhand, India
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <RiUserFollowLine size={30} className="text-themeColor mt-1" />
              <div>
                <h4 className="text-2xl font-semibold mb-3">Follow Us</h4>
                <div className="flex items-center space-x-6 text-rose-500">
                  <a href="#" className="hover:text-pink-600 hover:scale-110 transition-all">
                    <FaInstagram size={26} />
                  </a>
                  <a href="#" className="hover:text-pink-600 hover:scale-110 transition-all">
                    <FaFacebookF size={26} />
                  </a>
                  <a href="#" className="hover:text-pink-600 hover:scale-110 transition-all">
                    <FaTwitter size={26} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;


