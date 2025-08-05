const Order = require('../../models/orderModel');
const Product = require('../../models/productModel');

const codOrderController = async (req, res) => {
  try {
    const { cartItems, totalAmount } = req.body;
    const userId = req.userId;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // Fetch full product data
    const orderItems = await Promise.all(cartItems.map(async (item) => {
      const product = await Product.findById(item.productId);
      if (!product) return null;

      return {
        productId: product._id,
        name: product.productName,
        price: product.sellingPrice,
        quantity: item.quantity,
        image: product.productImage,
      };
    }));

    // Filter out null products
    const filteredItems = orderItems.filter(item => item !== null);

    const order = new Order({
      user: userId,
      items: filteredItems,
      amount: totalAmount,
      paymentMethod: "Cash on Delivery",
      paymentStatus: "Pending",
      status: "Processing",
    });

    await order.save();

    res.status(200).json({
      success: true,
      message: 'COD order placed successfully',
      order,
    });
  } catch (err) {
    console.error('COD Order Error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong' });
  }
};

module.exports = codOrderController;

