import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import SummaryApi from "../common";
import defaultAvatar from "../assest/signin.gif";
import { Mail, Phone, MapPin, Edit2, ShoppingBag, ShoppingCart } from "lucide-react";

const UserProfile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    profilePic: "",
  });

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchUserData = async () => {
    try {
      const res = await fetch(SummaryApi.current_user.url, {
        method: SummaryApi.current_user.method,
        credentials: "include",
      });
      const result = await res.json();
      console.log("User Profile Result:", result);

      if (result.success) {
        setUser({
          name: result.data.name,
          email: result.data.email,
          phone: result.data.phone,
          address: result.data.address,
          profilePic: result.data.profilePic,
        });
      } else {
        toast.error(result.message || "Failed to fetch user details");
      }
    } catch (error) {
      toast.error("Something went wrong while fetching profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const handleEditProfile = () => {
    navigate("/edit-profile");
  };

  const handleGoToOrders = () => {
    navigate("/order");
  };

  const handleGoToCart = () => {
    navigate("/cart");
  };

  // 🌟 Custom Loader Part
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-pink-100 to-rose-200">
        <div className="flex flex-col items-center gap-6">

          {/* Custom Perfume Bottle SVG */}
          <div className="w-24 h-24 animate-pulse">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <rect x="20" y="20" width="24" height="30" rx="4" fill="#f43f5e" />
              <rect x="26" y="10" width="12" height="10" rx="2" fill="#fb7185" />
              <path d="M26 10h12v2H26z" fill="#fda4af" />
              <circle cx="32" cy="55" r="3" fill="#f43f5e" />
            </svg>
          </div>

          {/* Animated Loading Text */}
          <p className="text-xl font-semibold text-rose-600 animate-pulse">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  // 🌟 User Profile Page
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-pink-100 to-rose-200 p-6">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl w-full max-w-2xl p-8 relative">

        {/* Edit Profile Button */}
        {/* <div className="absolute top-4 right-4">
          <button
            onClick={handleEditProfile}
            className="bg-rose-600 text-white p-2 rounded-full shadow-md hover:bg-rose-700 transition duration-200 flex items-center justify-center"
          >
            <Edit2 className="w-5 h-5" />
          </button>
        </div> */}

        <div className="flex flex-col md:flex-row items-center gap-8">

          {/* Profile Image + Name */}
          <div className="flex flex-col items-center">
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-md">
              <img
                src={user.profilePic || defaultAvatar}
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-2xl font-bold text-black mt-3">{user.name}</h2>
          </div>

          {/* User Info */}
          <div className="flex-1 w-full">
            <div className="bg-white rounded-xl shadow p-4 space-y-4">
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="w-5 h-5 text-rose-500" />
                <span className="font-medium">Email:</span>
                <span className="text-sm">{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="w-5 h-5 text-rose-500" />
                <span className="font-medium">Phone:</span>
                <span className="text-sm">{user.phone}</span>
              </div>
              <div className="flex items-start gap-3 text-gray-700">
                <MapPin className="w-5 h-5 text-rose-500 mt-1" />
                <span className="font-medium">Address:</span>
                <span className="text-sm">{user.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={handleGoToOrders}
            className="flex items-center justify-center gap-2 bg-themeColor hover:bg-hover text-white px-6 py-2 rounded-full shadow-md transition duration-200"
          >
            <ShoppingBag className="w-5 h-5" />
            Your Orders
          </button>

          <button
            onClick={handleGoToCart}
            className="flex items-center justify-center gap-2 bg-themeColor hover:bg-hover text-white px-6 py-2 rounded-full shadow-md transition duration-200"
          >
            <ShoppingCart className="w-5 h-5" />
            Your Cart
          </button>
        </div>

        {/* Footer Text */}
        <div className="mt-8 border-t pt-4 text-center text-gray-600 text-sm">
          Thank you for being a part of{" "}
          <span className="text-rose-500 font-semibold">M'AME</span> Family!
        </div>

      </div>
    </section>
  );
};

export default UserProfile;
