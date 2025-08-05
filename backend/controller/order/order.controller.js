const orderModel = require('../../models/orderModel');

const orderController = async (req, res) => {
  try {
    const orderList = await orderModel.find({ user: req.userId })
      .populate({
        path: "items.productId",
        model: "Product",
        select: "productName productImage sellingPrice",
      })
      .populate({
        path: "user",
        model: "User",
        select: "name email address phone", // Added 'phone' to include phone details
      })
      .sort({ createdAt: -1 });

    const formattedOrders = orderList.map(order => ({
      _id: order._id,
      createdAt: order.createdAt,
      totalAmount: order.amount,
      status: order.status,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      shipping_options: {
        amount_shipping: order.shippingAmount || 0, // Adjusted to reflect actual shipping amount
      },
      user: {
        name: order.user?.name || "N/A",
        email: order.user?.email || "N/A",
        address: order.user?.address || "N/A",
        phone: order.user?.phone || "N/A", // Included phone number in user details
      },
      productDetails: order.items.map(item => ({
        name: item.productId?.productName || item.name || "N/A",
        image: item.productId?.productImage || item.image || [],
        price: item.productId?.sellingPrice || item.price || 0,
        quantity: item.quantity || 1,
        cancelled: item.cancelled || false,
      }))
    }));

    res.json({ data: formattedOrders, success: true });

  } catch (error) {
    console.error("Order list error:", error);
    res.status(500).json({ message: error.message || error, success: false });
  }
};

module.exports = orderController;
