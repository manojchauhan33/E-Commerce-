// import React, { useContext, useEffect, useMemo, useState } from 'react';
// import SummaryApi from '../common';
// import Context from '../context';
// import displayINRCurrency from '../helpers/displayCurrency';
// import { MdDelete } from "react-icons/md";
// import { loadStripe } from '@stripe/stripe-js';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-hot-toast';
// import Swal from 'sweetalert2';

// const Cart = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const context = useContext(Context);
//   const navigate = useNavigate();

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch(SummaryApi.addToCartProductView.url, {
//         method: SummaryApi.addToCartProductView.method,
//         credentials: 'include',
//         headers: { 'Content-Type': 'application/json' },
//       });
//       const result = await response.json();
//       if (result.success) {
//         setData(result.data);
//       } else {
//         toast.error('Failed to fetch cart data');
//       }
//     } catch (error) {
//       console.error('Error fetching cart data:', error);
//       toast.error('Something went wrong');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const updateQty = async (id, quantity) => {
//     if (quantity < 1) return;
//     try {
//       const res = await fetch(SummaryApi.updateCartProduct.url, {
//         method: SummaryApi.updateCartProduct.method,
//         credentials: 'include',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ _id: id, quantity }),
//       });
//       const result = await res.json();
//       if (result.success) fetchData();
//     } catch (error) {
//       toast.error("Failed to update quantity");
//     }
//   };

//   const deleteCartProduct = async (id) => {
//     try {
//       const res = await fetch(SummaryApi.deleteCartProduct.url, {
//         method: SummaryApi.deleteCartProduct.method,
//         credentials: 'include',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ _id: id }),
//       });
//       const result = await res.json();
//       if (result.success) {
//         fetchData();
//         context.fetchUserAddToCart();
//       } else {
//         toast.error('Failed to delete item');
//       }
//     } catch (error) {
//       toast.error("Error deleting product");
//     }
//   };

//   const handlePayment = async () => {
//     if (!data.length) return toast.error("Cart is empty");
//     const stripePromise = await loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY);
//     try {
//       const res = await fetch(SummaryApi.payment.url, {
//         method: SummaryApi.payment.method,
//         credentials: 'include',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ cartItems: data }),
//       });
//       const result = await res.json();
//       if (result?.id) {
//         stripePromise.redirectToCheckout({ sessionId: result.id });
//       } else {
//         toast.error('Failed to create payment session.');
//       }
//     } catch (error) {
//       toast.error('Payment error');
//     }
//   };

//   const handleCOD = async () => {
//     if (!data.length) return toast.error("Cart is empty");

//     const result = await Swal.fire({
//       title: 'Confirm Order',
//       text: 'Are you sure you want to place this order via Cash on Delivery?',
//       icon: 'question',
//       showCancelButton: true,
//       confirmButtonColor: '#10B981',
//       cancelButtonColor: '#EF4444',
//       confirmButtonText: 'Yes, place order',
//       cancelButtonText: 'Cancel',
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const formattedCart = data.map(item => ({
//         productId: item?.productId?._id,
//         quantity: item?.quantity,
//       }));

//       const res = await fetch(SummaryApi.createOrder.url, {
//         method: SummaryApi.createOrder.method,
//         credentials: 'include',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           cartItems: formattedCart,
//           totalAmount: totalPrice,
//         }),
//       });

//       const response = await res.json();
//       if (response.success) {
//         Swal.fire('Order Placed!', 'Your COD order has been placed successfully.', 'success');
//         setData([]);
//         context.fetchUserAddToCart();

//         for (let product of data) {
//           await deleteCartProduct(product._id);
//         }

//         setTimeout(() => navigate('/order'), 2000);
//       } else {
//         Swal.fire('Error', 'Failed to place COD order.', 'error');
//       }
//     } catch (error) {
//       console.error(error);
//       Swal.fire('Oops!', 'Something went wrong.', 'error');
//     }
//   };

//   const totalQty = useMemo(() => data.reduce((acc, item) => acc + item.quantity, 0), [data]);
//   const totalPrice = useMemo(() => data.reduce((acc, item) => {
//     const price = item?.productId?.sellingPrice || 0;
//     return acc + item.quantity * price;
//   }, 0), [data]);

//   return (
//     <div className='container mx-auto px-4 py-5'>
//       <div className='text-center text-lg my-3'>
//         {!loading && data.length === 0 && (
//           <p className='bg-white py-5 text-gray-600 rounded'>No Items in Cart</p>
//         )}
//       </div>

//       <div className='flex flex-col lg:flex-row gap-10 lg:justify-between'>
//         {/* Cart Items Section */}
//         <div className='w-full max-w-3xl'>
//           {loading ? (
//             [...Array(4)].map((_, i) => (
//               <div key={i} className='w-full h-32 bg-slate-200 border rounded animate-pulse my-2'></div>
//             ))
//           ) : (
//             data.map(product => (
//               <div
//                 key={product._id}
//                 className='grid grid-cols-[128px,1fr] border rounded mb-3 bg-white shadow-sm'
//               >
//                 <div className='w-32 h-32'>
//                   <img
//                     src={product?.productId?.productImage?.[0] || '/default.jpg'}
//                     alt={product?.productId?.productName}
//                     className='w-full h-full object-contain p-2'
//                   />
//                 </div>
//                 <div className='p-3 relative'>
//                   <div
//                     className='absolute top-2 right-2 cursor-pointer text-red-600 hover:text-white hover:bg-red-600 rounded-full p-1'
//                     onClick={() => deleteCartProduct(product._id)}
//                   >
//                     <MdDelete />
//                   </div>
//                   <h2 className='text-lg font-semibold line-clamp-1'>
//                     {product?.productId?.productName || 'No Name'}
//                   </h2>
//                   <p className='text-sm text-gray-500'>
//                     {product?.productId?.category || 'No Category'}
//                   </p>
//                   <div className='flex justify-between items-center mt-1'>
//                     <p className='text-themeColor font-medium'>
//                       {displayINRCurrency(product?.productId?.sellingPrice || 0)}
//                     </p>
//                     <p className='font-semibold text-gray-700'>
//                       {displayINRCurrency((product?.productId?.sellingPrice || 0) * product.quantity)}
//                     </p>
//                   </div>
//                   <div className='flex gap-3 mt-2'>
//                     <button
//                       className='w-6 h-6 border rounded'
//                       onClick={() => updateQty(product._id, product.quantity - 1)}
//                       disabled={product.quantity <= 1}
//                     >
//                       -
//                     </button>
//                     <span>{product.quantity}</span>
//                     <button
//                       className='w-6 h-6 border rounded'
//                       onClick={() => updateQty(product._id, product.quantity + 1)}
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {data.length > 0 && !loading && (
//           <div className='w-full max-w-sm bg-white border rounded p-4 shadow-md'>
//             <h2 className='text-lg font-bold mb-3 border-b pb-1'>Summary</h2>
//             <div className='flex justify-between text-gray-700 mb-2'>
//               <p>Total Quantity</p>
//               <p>{totalQty}</p>
//             </div>
//             <div className='flex justify-between text-gray-700 mb-4'>
//               <p>Total Price</p>
//               <p>{displayINRCurrency(totalPrice)}</p>
//             </div>
//             <div className='flex flex-col gap-2'>
//               <button
//                 className='bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-all duration-200'
//                 onClick={handlePayment}
//               >
//                 Pay Online
//               </button>
//               <button
//                 className='bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-all duration-200'
//                 onClick={handleCOD}
//               >
//                 Cash on Delivery
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Cart;



import React, { useContext, useEffect, useMemo, useState } from 'react';
import { MdDelete } from "react-icons/md";
import { loadStripe } from '@stripe/stripe-js';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import displayINRCurrency from '../helpers/displayCurrency';
import Context from '../context';
import SummaryApi from '../common';
import { toast } from 'react-hot-toast';

const Cart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const context = useContext(Context);
  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(SummaryApi.addToCartProductView.url, {
        method: SummaryApi.addToCartProductView.method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      });
      const result = await response.json();
      if (result.success) {
        setData(result.data);
      } else {
        toast.error('Failed to fetch cart data');
      }
    } catch (error) {
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateQty = async (id, quantity) => {
    if (quantity < 1) return;
    try {
      const res = await fetch(SummaryApi.updateCartProduct.url, {
        method: SummaryApi.updateCartProduct.method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ _id: id, quantity }),
      });
      const result = await res.json();
      if (result.success) fetchData();
    } catch (error) {
      toast.error("Failed to update quantity");
    }
  };

  const deleteCartProduct = async (id) => {
    try {
      const res = await fetch(SummaryApi.deleteCartProduct.url, {
        method: SummaryApi.deleteCartProduct.method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ _id: id }),
      });
      const result = await res.json();
      if (result.success) {
        fetchData();
        context.fetchUserAddToCart();
      } else {
        toast.error('Failed to delete item');
      }
    } catch (error) {
      toast.error("Error deleting product");
    }
  };

  const handlePayment = async () => {
    if (!data.length) return toast.error("Cart is empty");
    const stripePromise = await loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY);
    try {
      const res = await fetch(SummaryApi.payment.url, {
        method: SummaryApi.payment.method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartItems: data }),
      });
      const result = await res.json();
      if (result?.id) {
        stripePromise.redirectToCheckout({ sessionId: result.id });
      } else {
        toast.error('Failed to create payment session.');
      }
    } catch (error) {
      toast.error('Payment error');
    }
  };

  const handleCOD = async () => {
    if (!data.length) return toast.error("Cart is empty");

    const result = await Swal.fire({
      title: 'Confirm Order',
      text: 'Are you sure you want to place this order via Cash on Delivery?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10B981',
      cancelButtonColor: '#EF4444',
      confirmButtonText: 'Yes, place order',
      cancelButtonText: 'Cancel',
    });

    if (!result.isConfirmed) return;

    try {
      const formattedCart = data.map(item => ({
        productId: item?.productId?._id,
        quantity: item?.quantity,
      }));

      const res = await fetch(SummaryApi.createOrder.url, {
        method: SummaryApi.createOrder.method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cartItems: formattedCart,
          totalAmount: totalPrice,
        }),
      });

      const response = await res.json();
      if (response.success) {
        Swal.fire('Order Placed!', 'Your COD order has been placed successfully.', 'success');
        setData([]);
        context.fetchUserAddToCart();

        for (let product of data) {
          await deleteCartProduct(product._id);
        }

        setTimeout(() => navigate('/order'), 2000);
      } else {
        Swal.fire('Error', 'Failed to place COD order.', 'error');
      }
    } catch (error) {
      console.error(error);
      Swal.fire('Oops!', 'Something went wrong.', 'error');
    }
  };

  const totalQty = useMemo(() => data.reduce((acc, item) => acc + item.quantity, 0), [data]);
  const totalPrice = useMemo(() => data.reduce((acc, item) => {
    const price = item?.productId?.sellingPrice || 0;
    return acc + item.quantity * price;
  }, 0), [data]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-themeColor text-white text-center rounded-lg p-6 mb-8">
        <h1 className="text-3xl font-bold">Your Shopping Cart</h1>
        <p className="mt-2 text-lg">Review your items before proceeding to checkout</p>
      </div>

      {!loading && data.length === 0 && (
        <div className="bg-gray-100 p-8 rounded-lg shadow-lg text-center">
          <p className="text-xl text-gray-500">No items in your cart yet. Add something to start shopping!</p>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1">
          {loading ? (
            [...Array(4)].map((_, i) => (
              <div key={i} className="w-full h-32 bg-gray-300 rounded animate-pulse mb-6" />
            ))
          ) : (
            data.map(product => (
              <div key={product._id} className="flex gap-6 bg-white p-6 mb-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img
                  src={product?.productId?.productImage?.[0] || '/default.jpg'}
                  alt={product?.productId?.productName}
                  className="w-32 h-32 object-contain rounded-lg shadow-md"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-xl font-semibold">{product?.productId?.productName || 'No Name'}</h2>
                      <p className="text-sm text-gray-500">{product?.productId?.category || 'No Category'}</p>
                    </div>
                    <button
                      onClick={() => deleteCartProduct(product._id)}
                      className="text-red-600 hover:text-white hover:bg-red-600 p-2 rounded-full transition-all duration-200"
                    >
                      <MdDelete size={24} />
                    </button>
                  </div>
                  <div className="flex justify-between mt-4 items-center">
                    <p className="text-lg font-semibold text-themeColor">
                      {displayINRCurrency(product?.productId?.sellingPrice || 0)}
                    </p>
                    <p className="text-lg font-semibold">
                      {displayINRCurrency((product?.productId?.sellingPrice || 0) * product.quantity)}
                    </p>
                  </div>
                  <div className="flex gap-2 items-center mt-3">
                    <button
                      className="w-8 h-8 bg-gray-200 rounded-full text-xl hover:bg-gray-300"
                      onClick={() => updateQty(product._id, product.quantity - 1)}
                      disabled={product.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="px-3 text-xl">{product.quantity}</span>
                    <button
                      className="w-8 h-8 bg-gray-200 rounded-full text-xl hover:bg-gray-300"
                      onClick={() => updateQty(product._id, product.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary Section */}
        {data.length > 0 && !loading && (
          <div className="w-full max-w-sm bg-white p-8 rounded-lg shadow-xl">
            <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Order Overview</h2>
            <div className="flex justify-between text-lg mb-4">
              <span>Total Items:</span>
              <span>{totalQty}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold mb-6">
              <span>Total Price:</span>
              <span>{displayINRCurrency(totalPrice)}</span>
            </div>
            <div className="flex flex-col gap-4">
              <button
                className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                onClick={handlePayment}
              >
                Pay Online
              </button>
              <button
                className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
                onClick={handleCOD}
              >
                Cash on Delivery
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
