import React, { useEffect, useState } from "react";
import moment from "moment";
import displayINRCurrency from "../helpers/displayCurrency";
import ConfirmModal from "../components/ConfirmModal";

const OrderPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({ orderId: "", action: "", message: "" });

  const fetchOrderDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/order-list", {
        method: "GET",
        credentials: "include",
      });
      const responseData = await response.json();
      setData(responseData.data || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, []);

  const openModal = (orderId, action) => {
    const message =
      action === "cancel"
        ? "Are you sure you want to cancel this order?"
        : "Are you sure you want to delete this cancelled order?";

    setModalData({ orderId, action, message });
    setShowModal(true);
  };

  const handleConfirmAction = async () => {
    const { orderId, action } = modalData;
    setShowModal(false);

    try {
      const url =
        action === "cancel"
          ? `http://localhost:8080/api/order-cancel/${orderId}`
          : `http://localhost:8080/api/delete-order/${orderId}`;
      const method = action === "cancel" ? "PATCH" : "DELETE";

      const res = await fetch(url, {
        method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await res.json();
      if (res.ok) {
        alert(`${action === "cancel" ? "Order cancelled" : "Order deleted"} successfully.`);
        fetchOrderDetails();
      } else {
        alert(result.message || `Failed to ${action} the order.`);
      }
    } catch (error) {
      console.error(`${action} order error:`, error);
      alert("Something went wrong!");
    }
  };

  const canBeCancelled = (status) => {
    return ["Pending", "Confirmed", "Processing"].includes(status);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-xl">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 border-4 border-t-4 border-blue-600 rounded-full animate-spin"></div>
          <span>Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ConfirmModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmAction}
        message={modalData.message}
      />

      {data.length === 0 ? (
        <p className="flex items-center justify-center h-screen text-gray-600 text-xl">
          No Orders Available
        </p>
      ) : (
        <div className="p-4 w-full space-y-6">
          {data.map((item) => (
            <div key={item._id} className="border rounded-lg p-4 shadow bg-white">
              <p className="font-semibold text-lg mb-2 text-blue-700">
                Order Date: {moment(item.createdAt).format("LL")}
              </p>

              <div className="flex flex-col lg:flex-row justify-between gap-4">
                {/* Product List & User Info */}
                <div className="grid gap-3 flex-1">
                  {item?.productDetails?.map((product) => (
                    <div key={product._id} className="flex gap-3 bg-slate-100 rounded-md p-2">
                      <img
                        src={product?.image?.[0] || "/default.jpg"}
                        alt={product?.name || "Product"}
                        className="w-24 h-24 object-contain"
                      />
                      <div className="flex flex-col justify-between">
                        <div>
                          <div className="font-medium text-lg line-clamp-1">
                            {product?.name || "N/A"}
                          </div>
                          <div className="flex items-center gap-4 mt-1">
                            <div className="text-red-500 text-lg">
                              {displayINRCurrency(product?.price || 0)}
                            </div>
                            <p className="text-gray-700">
                              Quantity: {product?.quantity || 1}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="border p-4 rounded-md bg-gray-50">
                    <h3 className="font-semibold text-md mb-2">User Details</h3>
                    <p><span className="font-semibold">Name:</span> {item?.user?.name}</p>
                    <p><span className="font-semibold">Email:</span> {item?.user?.email}</p>
                    <p><span className="font-semibold">Address:</span> {item?.user?.address}</p>
                    <p><span className="font-semibold">Phone:</span> {item?.user?.phone || "N/A"}</p>
                  </div>
                </div>

                {/* Payment & Shipping */}
                <div className="flex flex-col gap-4 min-w-[280px]">
                  <div className="border rounded p-3 space-y-1">
                    <div className="text-lg font-semibold text-themeColor">Payment Details</div>
                    <p>
                      Method:{" "}
                      <span className="font-medium">
                        {item?.paymentMethod?.toUpperCase() || "CASH ON DELIVERY"}
                      </span>
                    </p>
                    <p>
                      Status:{" "}
                      <span className="font-medium">{item?.paymentStatus || "Pending"}</span>
                    </p>

                    {canBeCancelled(item?.paymentStatus) && (
                      <button
                        onClick={() => openModal(item._id, "cancel")}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded mt-2 transition duration-200"
                      >
                        Cancel Order
                      </button>
                    )}

                    {item?.paymentStatus === "Cancelled" && (
                      <button
                        onClick={() => openModal(item._id, "delete")}
                        className="bg-red-500 hover:bg-red-700 text-white px-4 py-1 rounded mt-2 transition duration-200"
                      >
                        Delete Order
                      </button>
                    )}
                  </div>

                  <div className="border rounded p-3">
                    <div className="text-lg font-semibold text-gray-800">Shipping</div>
                    <p>
                      Amount:{" "}
                      <span className="font-medium">
                        {displayINRCurrency(item?.shipping_options?.amount_shipping || 0)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="text-lg font-semibold text-right lg:w-1/5 text-gray-800">
                  <div>Total:</div>
                  <div className="text-green-600 text-xl">
                    {displayINRCurrency(item?.totalAmount || 0)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Note Section */}
      <div className="mt-10 p-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 max-w-4xl mx-auto rounded">
        <p className="text-sm">
        <strong>Note:</strong> You can only cancel your item if its payment status is <span className="font-medium">"Pending"</span> or <span className="font-medium">"Confirmed"</span>. If the order has been <span className="font-medium">"Shipped"</span>, <span className="font-medium">"Arrived"</span>, or <span className="font-medium">"Delivered"</span>, cancellation is not possible.
        </p>
      </div>
    </div>
  );
};

export default OrderPage;
