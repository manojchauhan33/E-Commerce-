const stripe = require("../../config/stripe");
const userModel = require("../../models/userModel");

const paymentController = async (request, response) => {
  try {
    const { cartItems } = request.body;

    if (!request.userId) {
      return response.status(401).json({
        message: "User not authenticated",
        error: true,
        success: false,
      });
    }

    const user = await userModel.findById(request.userId);

    if (!user) {
      return response.status(404).json({
        message: "User not found",
        error: true,
        success: false,
      });
    }

    const params = {
      submit_type: "pay",
      mode: "payment",
      payment_method_types: ["card"],
      billing_address_collection: "auto",

      shipping_options: [
        {
          shipping_rate: process.env.STRIPE_SHIPPING_RATE,
        },
      ],

      customer_email: user.email,

      metadata: {
        userId: request.userId,
      },

      line_items: cartItems.map((item) => ({
        price_data: {
          currency: "inr",
          product_data: {
            name: item.productId.productName,
            images: [item.productId.productImage[0]],
            metadata: {
              productId: item.productId._id,
            },
          },
          unit_amount: Math.round(Number(item.productId.sellingPrice) * 100),
        },
        adjustable_quantity: {
          enabled: true,
          minimum: 1,
        },
        quantity: item.quantity,
      })),

      success_url: `${process.env.CLIENT_URL}/success`,
      cancel_url: `${process.env.CLIENT_URL}/cancel`,
    };

    const session = await stripe.checkout.sessions.create(params);

    response.status(303).json(session);
  } catch (error) {
    response.status(500).json({
      message: error?.message || "Payment Failed",
      error: true,
      success: false,
    });
  }
};

module.exports = paymentController;
