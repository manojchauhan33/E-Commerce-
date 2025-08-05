import React from 'react'

const ForgotPassowrd = () => {
  return (
    <div>ForgotPassowrd</div>
  )
}

export default ForgotPassowrd


// import React, { useState } from 'react';
// import { toast } from 'react-toastify';
// import SummaryApi from '../common';

// const ForgetPassword = () => {
//   const [email, setEmail] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const response = await fetch(SummaryApi.forgetPassword.url, {
//       method: SummaryApi.forgetPassword.method,
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email }),
//     });

//     const data = await response.json();

//     if (data.success) {
//       toast.success(data.message);
//     } else {
//       toast.error(data.message);
//     }
//   };

//   return (
//     <section id="forget-password">
//       <div className="container mx-auto p-4">
//         <div className="bg-white p-5 w-full max-w-sm mx-auto">
//           <h2 className="text-center text-xl font-bold mb-4">Forget Password</h2>
//           <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//             <label>Email:</label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="p-2 border rounded"
//             />
//             <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-700">
//               Submit
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ForgetPassword;