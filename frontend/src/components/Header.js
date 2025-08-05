// import React, { useContext, useState } from 'react';
// import Logo from './Logo';
// import { FiSearch } from "react-icons/fi";
// import { FaRegCircleUser } from "react-icons/fa6";
// import { FaShoppingCart } from "react-icons/fa";
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import SummaryApi from '../common';
// import { toast } from 'react-toastify';
// import { setUserDetails } from '../store/userSlice';
// import ROLE from '../common/role';
// import Context from '../context';
// import { MdSettingsInputComponent } from "react-icons/md";

// const Header = () => {
//   const user = useSelector(state => state?.user?.user);
//   const dispatch = useDispatch();
//   const [menuDisplay, setMenuDisplay] = useState(false);
//   const context = useContext(Context);
//   const navigate = useNavigate();
//   const searchInput = useLocation();
//   const URLSearch = new URLSearchParams(searchInput?.search);
//   const searchQuery = URLSearch.getAll("q");
//   const [search, setSearch] = useState(searchQuery);

//   const handleLogout = async () => {
//     const fetchData = await fetch(SummaryApi.logout_user.url, {
//       method: SummaryApi.logout_user.method,
//       credentials: 'include'
//     });

//     const data = await fetchData.json();

//     if (data.success) {
//       toast.success(data.message);
//       dispatch(setUserDetails(null));
//       navigate("/");
//     }

//     if (data.error) {
//       toast.error(data.message);
//     }
//   };

//   const handleSearch = (e) => {
//     const { value } = e.target;
//     setSearch(value);

//     if (value) {
//       navigate(`/search?q=${value}`);
//     } else {
//       navigate("/search");
//     }
//   };

//   const handleCollabClick = () => {
//     navigate("/costomise");
//   };

//   return (
//     <header className='h-16 shadow-md bg-white fixed w-full z-40'>
//       <div className='h-full container mx-auto flex items-center px-4 justify-between'>
//         {/* Logo */}
//         <div>
//           <Link to={"/"}>
//             <Logo w={120} h={80} />
//           </Link>
//         </div>

//         {/* Search Bar */}
//         <div className="hidden lg:flex items-center w-full max-w-sm bg-gray-100 border border-gray-300 rounded-full px-4 py-2">
//           <input
//             type="text"
//             placeholder="Begin your product journey...."
//             className="flex-grow bg-transparent text-sm text-gray-700 placeholder-gray-300 outline-none pr-2"
//             onChange={handleSearch}
//             value={search}
//           />
//           <FiSearch className="text-gray-500 text-lg" />
//         </div>

//         {/* Right Section */}
//         <div className='flex items-center gap-6'>

//           {/* Customise Button */}
//           {user?._id && (
//             <Link to="/costomise" className="relative inline-block group">
//               <button
//                 onClick={handleCollabClick}
//                 className="p-3 rounded-full bg-themeColor text-white hover:bg-hover transition-colors duration-200"
//               >
//                 <MdSettingsInputComponent className="text-base" />
//               </button>
//               <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-2 py-1 text-xs text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
//                 Customise
//               </div>
//             </Link>
//           )}

//           {/* Profile Dropdown */}
//           <div className='relative flex justify-center'>
//             {user?._id && (
//               <div className='text-3xl cursor-pointer relative flex justify-center' onClick={() => setMenuDisplay(prev => !prev)}>
//                 {user?.profilePic ? (
//                   <img src={user?.profilePic} className='w-10 h-10 rounded-full hover:ring-2 ring-themeColor transition-all' alt={user?.name} />
//                 ) : (
//                   <FaRegCircleUser />
//                 )}
//               </div>
//             )}

//             {menuDisplay && (
//               <div className='absolute bg-white top-12 right-0 w-44 shadow-lg rounded-md p-3 animate-fade-in z-30'>
//                 <nav className="flex flex-col gap-2">
//                   {user?.role === ROLE.ADMIN && (
//                     <Link to="/admin-panel/all-products" className='hover:bg-gray-100 px-3 py-2 rounded-md flex items-center gap-2' onClick={() => setMenuDisplay(false)}>
//                        Admin Panel
//                     </Link>
//                   )}
//                   <Link to="/order" className='hover:bg-gray-100 px-3 py-2 rounded-md flex items-center gap-2' onClick={() => setMenuDisplay(false)}>
//                      Orders
//                   </Link>
//                   <Link to="/user-profile" className='hover:bg-gray-100 px-3 py-2 rounded-md flex items-center gap-2' onClick={() => setMenuDisplay(false)}>
//                      Your Profile
//                   </Link>
//                 </nav>
//               </div>
//             )}
//           </div>

//           {/* Cart */}
//           {user?._id && (
//             <Link to="/cart" className='text-2xl relative'>
//               <span><FaShoppingCart /></span>
//               <div className='bg-themeColor text-white w-5 h-5 rounded-full flex items-center justify-center text-xs absolute -top-2 -right-3 animate-bounce'>
//                 {context?.cartProductCount}
//               </div>
//             </Link>
//           )}

//           {/* Login / Logout */}
//           <div>
//             {user?._id ? (
//               <button
//                 onClick={handleLogout}
//                 className='flex items-center gap-2 px-4 py-2 rounded-full text-white bg-themeColor hover:bg-hover transition-all duration-300 shadow-md'
//               >
//                 <FaRegCircleUser className="text-base" />
//                 Logout
//               </button>
//             ) : (
//               <Link
//                 to="/login"
//                 className='flex items-center gap-2 px-4 py-2 rounded-full text-white bg-gradient-to-r from-green-400 to-blue-500 hover:from-blue-500 hover:to-green-400 transition-all duration-300 shadow-md'
//               >
//                 <FaRegCircleUser className="text-base" />
//                 Login
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


import React, { useContext, useState } from 'react';
import Logo from './Logo';
import { FiSearch } from "react-icons/fi";
import { FaRegCircleUser } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import SummaryApi from '../common';
import { toast } from 'react-toastify';
import { setUserDetails } from '../store/userSlice';
import ROLE from '../common/role';
import Context from '../context';
import { MdSettingsInputComponent } from "react-icons/md";
import { MdAdminPanelSettings } from "react-icons/md";
import { FaBoxOpen } from "react-icons/fa";
import { MdOutlineSwitchAccount } from "react-icons/md";

const Header = () => {
  const user = useSelector(state => state?.user?.user);
  const dispatch = useDispatch();
  const [menuDisplay, setMenuDisplay] = useState(false);
  const context = useContext(Context);
  const navigate = useNavigate();
  const searchInput = useLocation();
  const URLSearch = new URLSearchParams(searchInput?.search);
  const searchQuery = URLSearch.getAll("q");
  const [search, setSearch] = useState(searchQuery);

  const handleLogout = async () => {
    const fetchData = await fetch(SummaryApi.logout_user.url, {
      method: SummaryApi.logout_user.method,
      credentials: 'include'
    });

    const data = await fetchData.json();

    if (data.success) {
      toast.success(data.message);
      dispatch(setUserDetails(null));
      navigate("/");
    }

    if (data.error) {
      toast.error(data.message);
    }
  };

  const handleSearch = (e) => {
    const { value } = e.target;
    setSearch(value);

    if (value) {
      navigate(`/search?q=${value}`);
    } else {
      navigate("/search");
    }
  };

  const handleCollabClick = () => {
    navigate("/costomise");
  };

  return (
    <header className='h-16 shadow-md bg-white fixed w-full z-40'>
      <div className='h-full container mx-auto flex items-center px-4 justify-between'>
        {/* Logo */}
        <div>
          <Link to={"/"}>
            <Logo w={120} h={80} />
          </Link>
        </div>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center w-full max-w-sm bg-gray-100 border border-gray-300 rounded-full px-4 py-2">
          <input
            type="text"
            placeholder="Begin your product journey...."
            className="flex-grow bg-transparent text-sm text-gray-700 placeholder-gray-300 outline-none pr-2"
            onChange={handleSearch}
            value={search}
          />
          <FiSearch className="text-gray-500 text-lg" />
        </div>

        {/* Right Section */}
        <div className='flex items-center gap-6'>

          {/* Customise Button */}
          {user?._id && (
            <Link to="/costomise" className="relative inline-block group">
              <button
                onClick={handleCollabClick}
                className="p-3 rounded-full bg-themeColor text-white hover:bg-hover transition-colors duration-200"
              >
                <MdSettingsInputComponent className="text-base" />
              </button>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-2 py-1 text-xs text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                Customise
              </div>
            </Link>
          )}

          {/* Profile Dropdown */}
          <div className='relative flex justify-center'>
            {user?._id && (
              <div className='text-3xl cursor-pointer relative flex justify-center' onClick={() => setMenuDisplay(prev => !prev)}>
                {user?.profilePic ? (
                  <img src={user?.profilePic} className='w-10 h-10 rounded-full hover:ring-2 ring-themeColor transition-all' alt={user?.name} />
                ) : (
                  <FaRegCircleUser />
                )}
              </div>
            )}

            {menuDisplay && (
              <div className='absolute bg-white top-12 right-0 w-44 shadow-lg rounded-md p-3 animate-fade-in z-30'>
                <nav className="flex flex-col gap-2">
                  {user?.role === ROLE.ADMIN && (
                    <Link to="/admin-panel/all-products" className='hover:bg-gray-100 px-3 py-2 rounded-md flex items-center gap-2' onClick={() => setMenuDisplay(false)}>
                      <MdAdminPanelSettings className="text-lg text-themeColor" />
                      Admin Panel
                    </Link>
                  )}
                  <Link to="/order" className='hover:bg-gray-100 px-3 py-2 rounded-md flex items-center gap-2' onClick={() => setMenuDisplay(false)}>
                    <FaBoxOpen className="text-lg text-themeColor" />
                    Orders
                  </Link>
                  <Link to="/user-profile" className='hover:bg-gray-100 px-3 py-2 rounded-md flex items-center gap-2' onClick={() => setMenuDisplay(false)}>
                    <MdOutlineSwitchAccount className="text-lg text-themeColor" />
                    Your Profile
                  </Link>
                </nav>
              </div>
            )}
          </div>

          {/* Cart */}
          {user?._id && (
            <Link to="/cart" className='text-2xl relative'>
              <span><FaShoppingCart /></span>
              <div className='bg-themeColor text-white w-5 h-5 rounded-full flex items-center justify-center text-xs absolute -top-2 -right-3 animate-bounce'>
                {context?.cartProductCount}
              </div>
            </Link>
          )}

          {/* Login / Logout */}
          <div>
            {user?._id ? (
              <button
                onClick={handleLogout}
                className='flex items-center gap-2 px-4 py-2 rounded-full text-white bg-themeColor hover:bg-hover transition-all duration-300 shadow-md'
              >
                <FaRegCircleUser className="text-base" />
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className='flex items-center gap-2 px-4 py-2 rounded-full text-white bg-gradient-to-r from-green-400 to-blue-500 hover:from-blue-500 hover:to-green-400 transition-all duration-300 shadow-md'
              >
                <FaRegCircleUser className="text-base" />
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
