// import React, { useEffect, useState } from 'react'
// import SummaryApi from '../common'
// import { toast } from 'react-toastify'
// import moment from 'moment'
// import { MdModeEdit } from "react-icons/md";
// import ChangeUserRole from '../components/ChangeUserRole';

// const AllUsers = () => {
//     const [allUser, setAllUsers] = useState([])
//     const [openUpdateRole, setOpenUpdateRole] = useState(false)
//     const [updateUserDetails, setUpdateUserDetails] = useState({
//         email: "",
//         name: "",
//         role: "",
//         _id: "",
//         address: "",
//         phone: ""  
//     })

//     const fetchAllUsers = async () => {
//         const fetchData = await fetch(SummaryApi.allUser.url, {
//             method: SummaryApi.allUser.method,
//             credentials: 'include'
//         })

//         const dataResponse = await fetchData.json()

//         if (dataResponse.success) {
//             setAllUsers(dataResponse.data)
//         }

//         if (dataResponse.error) {
//             toast.error(dataResponse.message)
//         }
//     }

//     useEffect(() => {
//         fetchAllUsers()
//     }, [])

//     return (
//         <div className='bg-white pb-4'>
//             <table className='w-full userTable'>
//                 <thead>
//                     <tr className='bg-black text-white'>
//                         <th>Sr.</th>
//                         <th>Name</th>
//                         <th>Email</th>
//                         <th>Phone</th> 
//                         <th>Role</th>
//                         <th>Address</th> 
//                         <th>Created Date</th>
//                         <th>Action</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {
//                         allUser.map((el, index) => {
//                             return (
//                                 <tr key={el._id}>
//                                     <td>{index + 1}</td>
//                                     <td>{el?.name}</td>
//                                     <td>{el?.email}</td>
//                                     <td>{el?.phone || "N/A"}</td>
//                                     <td>{el?.role}</td>
//                                     <td>{el?.address || "N/A"}</td> 
//                                     <td>{moment(el?.createdAt).format('LL')}</td>
//                                     <td>
//                                         <button
//                                             className='bg-green-100 p-2 rounded-full cursor-pointer hover:bg-green-500 hover:text-white'
//                                             onClick={() => {
//                                                 setUpdateUserDetails(el)
//                                                 setOpenUpdateRole(true)
//                                             }}
//                                         >
//                                             <MdModeEdit />
//                                         </button>
//                                     </td>
//                                 </tr>
//                             )
//                         })
//                     }
//                 </tbody>
//             </table>

//             {
//                 openUpdateRole && (
//                     <ChangeUserRole
//                         onClose={() => setOpenUpdateRole(false)}
//                         name={updateUserDetails.name}
//                         email={updateUserDetails.email}
//                         role={updateUserDetails.role}
//                         userId={updateUserDetails._id}
//                         address={updateUserDetails.address}
//                         phone={updateUserDetails.phone}
//                         callFunc={fetchAllUsers}
//                     />
//                 )
//             }
//         </div>
//     )
// }

// export default AllUsers


import React, { useEffect, useState } from 'react';
import SummaryApi from '../common';
import { toast } from 'react-toastify';
import moment from 'moment';
import { MdModeEdit } from "react-icons/md";
import ChangeUserRole from '../components/ChangeUserRole';

const AllUsers = () => {
    const [allUser, setAllUsers] = useState([]);
    const [openUpdateRole, setOpenUpdateRole] = useState(false);
    const [updateUserDetails, setUpdateUserDetails] = useState({
        email: "",
        name: "",
        role: "",
        _id: "",
        address: "",
        phone: ""
    });

    const fetchAllUsers = async () => {
        const fetchData = await fetch(SummaryApi.allUser.url, {
            method: SummaryApi.allUser.method,
            credentials: 'include'
        });

        const dataResponse = await fetchData.json();

        if (dataResponse.success) {
            setAllUsers(dataResponse.data);
        }

        if (dataResponse.error) {
            toast.error(dataResponse.message);
        }
    };

    useEffect(() => {
        fetchAllUsers();
    }, []);

    return (
        <div className="p-6 min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100">
            <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-200 p-6">
                <h2 className="text-3xl font-extrabold text-gray-800 mb-6 border-b pb-4">
                     All Registered Users
                </h2>
                <div className="overflow-x-auto rounded-xl">
                    <table className="min-w-full table-auto text-sm text-left text-gray-700">
                        <thead className="bg-themeColor text-white">
                            <tr>
                                <th className="px-6 py-3">Sr.No.</th>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Email</th>
                                <th className="px-6 py-3">Phone</th>
                                <th className="px-6 py-3">Role</th>
                                <th className="px-6 py-3">Address</th>
                                <th className="px-6 py-3">Joined</th>
                                <th className="px-6 py-3 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {
                                allUser.map((el, index) => (
                                    <tr key={el._id} className="hover:bg-blue-50 transition-all duration-200">
                                        <td className="px-6 py-3 font-medium text-gray-900">{index + 1}</td>
                                        <td className="px-6 py-3">{el?.name}</td>
                                        <td className="px-6 py-3">{el?.email}</td>
                                        <td className="px-6 py-3">{el?.phone || "N/A"}</td>
                                        <td className="px-6 py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${el?.role === 'admin' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                                                {el?.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-3">{el?.address || "N/A"}</td>
                                        <td className="px-6 py-3">{moment(el?.createdAt).format('LL')}</td>
                                        <td className="px-6 py-3 text-center">
                                            <button
                                                className="inline-flex items-center justify-center bg-green-500 text-white p-2 rounded-full hover:bg-green-600 shadow-md"
                                                onClick={() => {
                                                    setUpdateUserDetails(el);
                                                    setOpenUpdateRole(true);
                                                }}
                                                title="Edit Role"
                                            >
                                                <MdModeEdit size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>

            {openUpdateRole && (
                <ChangeUserRole
                    onClose={() => setOpenUpdateRole(false)}
                    name={updateUserDetails.name}
                    email={updateUserDetails.email}
                    role={updateUserDetails.role}
                    userId={updateUserDetails._id}
                    address={updateUserDetails.address}
                    phone={updateUserDetails.phone}
                    callFunc={fetchAllUsers}
                />
            )}
        </div>
    );
};

export default AllUsers;
