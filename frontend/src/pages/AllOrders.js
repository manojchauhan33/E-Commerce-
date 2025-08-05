// import React, { useEffect, useState } from "react";
// import SummaryApi from "../common";
// import { toast } from "react-toastify";
// import moment from "moment";

// const paymentStatuses = [
//   "Pending",
//   "Confirmed",
//   "Shipped",
//   "Arrived",
//   "Delivered",
//   "Cancelled",
// ];

// const AllOrders = () => {
//   const [orders, setOrders] = useState([]);

//   const fetchOrders = async () => {
//     try {
//       const res = await fetch(SummaryApi.orderList.url, {
//         method: SummaryApi.orderList.method,
//         credentials: "include",
//       });

//       const data = await res.json();
//       if (data.success) {
//         setOrders(data.data);
//       } else {
//         toast.error(data.message || "Failed to fetch orders");
//       }
//     } catch (err) {
//       toast.error("Server error while fetching orders");
//     }
//   };

//   const handleStatusChange = async (orderId, key, newValue) => {
//     try {
//       const res = await fetch(SummaryApi.updateorder.url, {
//         method: SummaryApi.updateorder.method,
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "include",
//         body: JSON.stringify({ orderId, [key]: newValue }),
//       });

//       const data = await res.json();
//       if (data.success) {
//         toast.success("Order updated");
//         fetchOrders(); // Refresh after update
//       } else {
//         toast.error(data.message || "Failed to update order");
//       }
//     } catch (err) {
//       toast.error("Server error while updating order");
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   return (
//     <div className="p-4 bg-white min-h-screen">
//       <h2 className="text-2xl font-semibold mb-6 border-b pb-2">All Orders</h2>

//       {orders.length === 0 ? (
//         <p className="text-gray-500">No orders found.</p>
//       ) : (
//         <div className="space-y-6">
//           {orders.map((order, index) => (
//             <div
//               key={order._id}
//               className="p-4 border rounded-xl shadow-sm hover:shadow-md transition-all"
//             >
//               {/* Order Header */}
//               <div className="flex justify-between items-center mb-2">
//                 <h3 className="text-lg font-semibold text-blue-600">
//                   Order #{index + 1}
//                 </h3>
//                 <span className="text-sm text-gray-500">
//                   {moment(order.createdAt).format("LL")}
//                 </span>
//               </div>

//               {/* User + Payment Info */}
//               <div className="text-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
//                 <p><strong>User:</strong> {order?.user?.name || "N/A"}</p>
//                 <p><strong>Email:</strong> {order?.user?.email || "N/A"}</p>
//                 <p><strong>Address:</strong> {order?.user?.address || "N/A"}</p>
//                 <p><strong>Mobile:</strong> {order?.user?.phone || "N/A"}</p> {/* Fixed to 'phone' */}
//                 <p><strong>Payment Mode:</strong> {order.paymentMethod || "N/A"}</p>
//                 <p><strong>Total:</strong> ₹{order.amount || 0}</p>
//               </div>

//               {/* Payment Status Dropdown */}
//               <div className="mt-4">
//                 <label className="block text-sm font-medium mb-1">Payment Status</label>
//                 <select
//                   value={order.paymentStatus}
//                   onChange={(e) =>
//                     handleStatusChange(order._id, "paymentStatus", e.target.value)
//                   }
//                   className="border rounded px-2 py-1 w-full"
//                 >
//                   {paymentStatuses.map((status) => (
//                     <option key={status} value={status}>
//                       {status}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Products */}
//               <div className="mt-4">
//                 <strong>Products:</strong>
//                 <ul className="list-disc ml-6 mt-2">
//                   {(order.items || []).map((product, idx) => (
//                     <li
//                       key={idx}
//                       className="mb-2 flex items-center gap-3 border-b pb-2"
//                     >
//                       {product.image && product.image[0] && (
//                         <img
//                           src={product.image[0]}
//                           alt={product.name}
//                           className="w-14 h-14 object-cover rounded border"
//                         />
//                       )}
//                       <div>
//                         <p className="font-medium">{product.name}</p>
//                         <p className="text-sm text-gray-600">
//                           ₹{product.price} × {product.quantity}
//                         </p>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AllOrders;


import React, { useEffect, useState } from "react";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import moment from "moment";

// 🧩 Importing icons from react-icons
import { FiClipboard, FiUser, FiMail, FiMapPin, FiPhone, FiCreditCard, FiShoppingBag } from "react-icons/fi";
import { MdOutlineDateRange, MdOutlineCurrencyRupee } from "react-icons/md";

const paymentStatuses = [
  "Pending",
  "Confirmed",
  "Shipped",
  "Arrived",
  "Delivered",
  "Cancelled",
];

const statusColor = {
  Pending: "bg-yellow-100 text-yellow-800",
  Confirmed: "bg-blue-100 text-blue-800",
  Shipped: "bg-purple-100 text-purple-800",
  Arrived: "bg-teal-100 text-teal-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

const AllOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch(SummaryApi.orderList.url, {
        method: SummaryApi.orderList.method,
        credentials: "include",
      });

      const data = await res.json();
      if (data.success) {
        setOrders(data.data);
      } else {
        toast.error(data.message || "Failed to fetch orders");
      }
    } catch (err) {
      toast.error("Server error while fetching orders");
    }
  };

  const handleStatusChange = async (orderId, key, newValue) => {
    try {
      const res = await fetch(SummaryApi.updateorder.url, {
        method: SummaryApi.updateorder.method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ orderId, [key]: newValue }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Order updated");
        fetchOrders();
      } else {
        toast.error(data.message || "Failed to update order");
      }
    } catch (err) {
      toast.error("Server error while updating order");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-gray-100 to-white min-h-screen">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-8 border-b pb-3 flex items-center gap-2">
        <FiClipboard size={28} /> All Orders
      </h2>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders found.</p>
      ) : (
        <div className="grid gap-8">
          {orders.map((order, index) => (
            <div
              key={order._id}
              className="bg-white/60 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
                  <FiClipboard /> Order #{index + 1}
                </h3>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <MdOutlineDateRange /> {moment(order.createdAt).format("MMMM Do YYYY")}
                </span>
              </div>

              {/* User Info */}
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700 mb-4">
                <p><FiUser className="inline mr-1" /> <strong>User:</strong> {order?.user?.name || "N/A"}</p>
                <p><FiMail className="inline mr-1" /> <strong>Email:</strong> {order?.user?.email || "N/A"}</p>
                <p><FiMapPin className="inline mr-1" /> <strong>Address:</strong> {order?.user?.address || "N/A"}</p>
                <p><FiPhone className="inline mr-1" /> <strong>Phone:</strong> {order?.user?.phone || "N/A"}</p>
                <p><FiCreditCard className="inline mr-1" /> <strong>Payment:</strong> {order.paymentMethod}</p>
                <p><MdOutlineCurrencyRupee className="inline mr-1" /> <strong>Amount:</strong> ₹{order.amount?.toLocaleString()}</p>
              </div>

              {/* Status */}
              <div className="mt-2 mb-6">
                <label className="text-sm font-semibold text-gray-800 block mb-1">Payment Status</label>
                <select
                  value={order.paymentStatus}
                  onChange={(e) =>
                    handleStatusChange(order._id, "paymentStatus", e.target.value)
                  }
                  className="w-full rounded-lg px-3 py-2 border shadow-sm focus:ring-2 focus:ring-indigo-500"
                >
                  {paymentStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${statusColor[order.paymentStatus]}`}>
                  {order.paymentStatus}
                </span>
              </div>

              {/* Product List */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <FiShoppingBag /> Products
                </h4>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {order.items.map((product, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-white border rounded-xl p-3 shadow-sm hover:shadow-md transition">
                      <img
                        src={product.image[0]}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-md border"
                      />
                      <div>
                        <p className="font-semibold">{product.name}</p>
                        <p className="text-sm text-gray-600">
                          ₹{product.price} × {product.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllOrders;
