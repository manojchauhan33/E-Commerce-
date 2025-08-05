// import React, { useState } from 'react'
// import ROLE from '../common/role'
// import { IoMdClose } from "react-icons/io";
// import SummaryApi from '../common';
// import { toast } from 'react-toastify';

// const ChangeUserRole = ({
//     name,
//     email,
//     role,
//     userId,
//     onClose,
//     callFunc,
// }) => {
//     const [userRole,setUserRole] = useState(role)

//     const handleOnChangeSelect = (e) => {
//         setUserRole(e.target.value)

//         console.log(e.target.value)
//     }

//     const updateUserRole = async() =>{
//         const fetchResponse = await fetch(SummaryApi.updateUser.url,{
//             method : SummaryApi.updateUser.method,
//             credentials : 'include',
//             headers : {
//                 "content-type" : "application/json"
//             },
//             body : JSON.stringify({
//                 userId : userId,
//                 role : userRole
//             })
//         })

//         const responseData = await fetchResponse.json()

//         if(responseData.success){
//             toast.success(responseData.message)
//             onClose()
//             callFunc()
//         }

//         console.log("role updated",responseData)

//     }

//   return (
//     <div className='fixed top-0 bottom-0 left-0 right-0 w-full h-full z-10 flex justify-between items-center bg-slate-200 bg-opacity-50'>
//        <div className='mx-auto bg-white shadow-md p-4 w-full max-w-sm'>

//             <button className='block ml-auto' onClick={onClose}>
//                 <IoMdClose/>
//             </button>

//             <h1 className='pb-4 text-lg font-medium'>Change User Role</h1>

//              <p>Name : {name}</p>   
//              <p>Email : {email}</p> 

//             <div className='flex items-center justify-between my-4'>
//                 <p>Role :</p>  
//                 <select className='border px-4 py-1' value={userRole} onChange={handleOnChangeSelect}>
//                     {
//                         Object.values(ROLE).map(el => {
//                             return(
//                                 <option value={el} key={el}>{el}</option>
//                             )
//                         })
//                     }
//                 </select>
//             </div>


//             <button className='w-fit mx-auto block  py-1 px-3 rounded-full bg-red-600 text-white hover:bg-red-700' onClick={updateUserRole}>Change Role</button>
//        </div>
//     </div>
//   )
// }

// export default ChangeUserRole

import React, { useState } from 'react'
import ROLE from '../common/role'
import { IoMdClose } from "react-icons/io";
import SummaryApi from '../common';
import { toast } from 'react-toastify';

const ChangeUserRole = ({
    name,
    email,
    role,
    userId,
    onClose,
    callFunc,
}) => {
    const [userRole, setUserRole] = useState(role);

    const handleOnChangeSelect = (e) => {
        setUserRole(e.target.value);
    }

    const updateUserRole = async () => {
        const fetchResponse = await fetch(SummaryApi.updateUser.url, {
            method: SummaryApi.updateUser.method,
            credentials: 'include',
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                userId: userId,
                role: userRole
            })
        });

        const responseData = await fetchResponse.json();

        if (responseData.success) {
            toast.success(responseData.message);
            onClose();
            callFunc();
        }

        console.log("role updated", responseData);
    }

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 relative animate-fadeIn">
                <button 
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-red-600 text-xl"
                >
                    <IoMdClose />
                </button>

                <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                    🔄 Change User Role
                </h2>

                <div className="mb-3">
                    <p className="text-sm text-gray-600"><span className="font-medium">Name:</span> {name}</p>
                    <p className="text-sm text-gray-600"><span className="font-medium">Email:</span> {email}</p>
                </div>

                <div className="flex items-center justify-between my-6">
                    <label className="text-gray-700 font-medium">Role:</label>
                    <select
                        className="border border-gray-300 px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
                        value={userRole}
                        onChange={handleOnChangeSelect}
                    >
                        {Object.values(ROLE).map(el => (
                            <option value={el} key={el}>{el}</option>
                        ))}
                    </select>
                </div>

                <button
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition duration-200"
                    onClick={updateUserRole}
                >
                     Update Role
                </button>
            </div>
        </div>
    );
}

export default ChangeUserRole;
