const orderModel = require('../../models/orderModel');

const cancelSingleItem = async (req, res) => {
  const { orderId, productId } = req.body;

  try {
    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    order.items = order.items.map(item => {
      if (item.productId.toString() === productId.toString()) {
        item.cancelled = true;
      }
      return item;
    });

    await order.save();

    res.json({ success: true, message: 'Item cancelled successfully' });

  } catch (error) {
    console.error("Cancel item error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = cancelSingleItem;


