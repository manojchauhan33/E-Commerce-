const OrderModel = require("../../models/orderModel");

const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await OrderModel.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    const notAllowed = ["Shipped", "Delivered", "Cancelled"];
    if (notAllowed.includes(order.paymentStatus)) {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel order with status "${order.paymentStatus}"`,
      });
    }

    order.paymentStatus = "Cancelled";
    await order.save();

    res.json({ success: true, message: "Order cancelled successfully", data: order });
  } catch (error) {
    console.error("Cancel Order Error:", error);
    res.status(500).json({ success: false, message: "Server Error while cancelling order" });
  }
};

module.exports = cancelOrder;
