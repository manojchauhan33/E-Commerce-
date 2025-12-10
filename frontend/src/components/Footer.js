import React from "react";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-themeColor text-white pt-12 pb-6 px-6 border-t border-rose-200 shadow-inner">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {/* Brand Info */}
        <div>
          <h3 className="text-3xl font-bold text-black mb-4 tracking-wide">
            M'AME
          </h3>
          <p className="text-sm text-white mb-4 leading-relaxed">
            Unveil the essence of luxury with M'AME — your destination for
            premium perfumes crafted to perfection.
          </p>
          <p className="text-xs text-[#51e2f5]">
            &copy; 2025 M'AME. All Rights Reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-rose-600 transition-all">
                Home
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-rose-600 transition-all">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-rose-600 transition-all">
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/contect"
                className="hover:text-rose-600 transition-all"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-sm font-bold text-gray-900  uppercase tracking-wider mb-4">
            Get In Touch
          </h4>
          <p className="flex items-center gap-2 text-white text-sm mb-2">
            <FaEnvelope className="text-red-600" /> manojchauhan9963@gmail.com
          </p>
          <p className="flex items-center gap-2 text-white text-sm mb-4">
            <FaPhoneAlt className="text-red-600" /> +91 8057637365
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/manoj__chauhan33/"
              className="text-rose-500 hover:text-rose-600 transition transform hover:scale-110"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="https://www.facebook.com/login/"
              className="text-rose-500 hover:text-rose-600 transition transform hover:scale-110"
            >
              <FaFacebookF size={18} />
            </a>
            <a
              href="https://x.com/?lang=en"
              className="text-rose-500 hover:text-rose-600 transition transform hover:scale-110"
            >
              <FaTwitter size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
