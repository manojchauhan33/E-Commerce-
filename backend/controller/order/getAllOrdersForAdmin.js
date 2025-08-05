const orderModel = require("../../models/orderModel");
const userModel = require("../../models/userModel");

async function getAllOrdersForAdmin(req, res) {
  try {
    const orders = await orderModel.find().populate('user', 'name email address phone').sort({ createdAt: -1 });

    const formattedOrders = orders.map((order) => {
      return {
        _id: order._id,
        user: {
          name: order.user?.name || "N/A",
          email: order.user?.email || "N/A",
          address: order.user?.address || "N/A",
          phone: order.user?.phone || "N/A", // Mobile number displayed here
        },
        amount: order.amount,
        paymentStatus: order.paymentStatus,
        paymentMethod: order.paymentMethod,
        status: order.status,
        items: order.items,
        createdAt: order.createdAt,
      };
    });

    res.json({
      message: "All orders with user info",
      success: true,
      error: false,
      data: formattedOrders,
    });
  } catch (error) {
    console.error("Error fetching orders for admin:", error.message);
    res.status(500).json({
      message: error.message || "Server Error",
      success: false,
      error: true,
    });
  }
}

module.exports = getAllOrdersForAdmin;
