import React, { useEffect, useState } from "react";
import moment from "moment";
import displayINRCurrency from "../helpers/displayCurrency";
import ConfirmModal from "../components/ConfirmModal";
import SummaryApi from "../common"; 

const OrderPage = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({
    orderId: "",
    action: "",
    message: "",
  });


  const fetchOrderDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(SummaryApi.orderListss.url, {
        method: SummaryApi.orderListss.method,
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
      const apiConfig =
        action === "cancel"
          ? SummaryApi.cancelOrder(orderId)
          : {
              url: `${process.env.REACT_APP_BACKEND_URL}/api/delete-order/${orderId}`,
              method: "delete",
            };

      const res = await fetch(apiConfig.url, {
        method: apiConfig.method.toUpperCase(),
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
        alert(result.message || `Failed to ${action} the order`);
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
        Loading...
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
              <p className="font-semibold text-lg mb-2">
                Order Date: {moment(item.createdAt).format("LL")}
              </p>

              <div className="flex flex-col lg:flex-row justify-between gap-4">

                <div className="flex-1 space-y-3">
                  {item?.productDetails?.map((product) => (
                    <div key={product._id} className="flex gap-3 bg-slate-100 rounded-md p-2">
                      <img
                        src={product?.image?.[0]}
                        alt={product?.name}
                        className="w-24 h-24 object-contain"
                      />
                      <div>
                        <div className="font-medium">{product?.name}</div>
                        <div className="text-red-500">
                          {displayINRCurrency(product?.price)}
                        </div>
                        <div>Qty: {product?.quantity}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="min-w-[260px] space-y-3">
                  <div className="border p-3 rounded">
                    <div className="font-semibold">Payment</div>
                    <p>Method: {item?.paymentMethod?.toUpperCase() || "COD"}</p>
                    <p>Status: {item?.paymentStatus}</p>

                    {canBeCancelled(item?.paymentStatus) && (
                      <button
                        onClick={() => openModal(item._id, "cancel")}
                        className="bg-red-500 text-white px-4 py-1 rounded mt-2"
                      >
                        Cancel Order
                      </button>
                    )}

                    {item?.paymentStatus === "Cancelled" && (
                      <button
                        onClick={() => openModal(item._id, "delete")}
                        className="bg-red-700 text-white px-4 py-1 rounded mt-2"
                      >
                        Delete Order
                      </button>
                    )}
                  </div>

                  <div className="border p-3 rounded">
                    Shipping:{" "}
                    {displayINRCurrency(item?.shipping_options?.amount_shipping || 0)}
                  </div>
                </div>

                <div className="text-lg font-semibold">
                  Total:
                  <div className="text-green-600">
                    {displayINRCurrency(item?.totalAmount || 0)}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderPage;
