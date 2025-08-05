const orderModel = require("../../models/orderModel");

const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, paymentStatus, status } = req.body;

    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
    }

    if (status) {
      order.status = status;
    }

    await order.save();

    res.json({
      success: true,
      message: "Order updated successfully",
    });
  } catch (error) {
    console.error("Order update error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = updateOrderStatus;


