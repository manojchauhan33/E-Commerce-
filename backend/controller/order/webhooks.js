const stripe = require('../../config/stripe');
const OrderModel = require('../../models/orderModel');
const userModel = require('../../models/userModel');

const webhooks = async (request, response) => {
  const sig = request.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      request.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.log("Webhook signature error:", err.message);
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    console.log("Webhook triggered - session completed", session);

    try {
      const userId = session.metadata.userId;

      const user = await userModel.findById(userId).populate({
        path: 'cart.productId',
        model: 'productModel',
      });

      if (!user) {
        return response.status(404).json({ error: "User not found" });
      }

      const orderItems = user.cart.map(item => ({
        productId: item.productId._id,
        name: item.productId.productName,
        price: item.productId.sellingPrice,
        quantity: item.quantity,
        image: [item.productId.productImage], // array
      }));

      const newOrder = new OrderModel({
        user: userId,
        items: orderItems,
        amount: session.amount_total / 100,
        paymentMethod: 'Stripe',
        paymentStatus: 'Paid',
      });

      await newOrder.save();

      // Empty the user's cart
      user.cart = [];
      await user.save();

      return response.status(200).json({ received: true });
    } catch (error) {
      console.log("Error saving order:", error);
      return response.status(500).json({ error: 'Internal Server Error' });
    }
  }

  return response.status(200).json({ received: true });
};

module.exports = webhooks;
