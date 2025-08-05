// controllers/order/deleteCancelledItem.js

const Order = require("../../models/orderModel");

const deleteCancelledItem = async (req, res) => {
  try {
    const { orderId, itemId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    const item = order.items.find(item => item._id.toString() === itemId);
    if (!item || !item.cancelled) {
      return res.status(400).json({ success: false, message: "Item is not cancelled" });
    }

    order.items = order.items.filter(item => item._id.toString() !== itemId);
    await order.save();

    res.json({ success: true, message: "Cancelled item deleted successfully" });
  } catch (error) {
    console.error("Delete cancelled item error:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

module.exports = deleteCancelledItem;
