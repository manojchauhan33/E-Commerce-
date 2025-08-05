const stripe = require('../../config/stripe')
const Order = require('../../models/orderModel')
const userModel = require('../../models/userModel')

const verifyPayment = async (req, res) => {
  try {
    const { sessionId } = req.body

    const session = await stripe.checkout.sessions.retrieve(sessionId)
    const lineItems = await stripe.checkout.sessions.listLineItems(sessionId, {
      expand: ['data.price.product']
    })

    const userId = session.metadata.userId
    const user = await userModel.findById(userId)

    const orderItems = lineItems.data.map(item => ({
      name: item.description,
      quantity: item.quantity,
      price: item.amount_total / 100,
      image: item.price.product.images || [],
      productId: item.price.product.metadata?.productId || ''
    }))

    const newOrder = new Order({
      userId,
      productDetails: orderItems,
      totalAmount: session.amount_total / 100,
      paymentDetails: {
        payment_status: session.payment_status,
        payment_method_type: session.payment_method_types
      },
      shipping_options: [{
        shipping_rate: session.shipping_cost?.shipping_rate,
        shipping_amount: session.shipping_cost?.amount_total / 100
      }]
    })

    await newOrder.save()

    res.json({ success: true, message: "Order Saved", order: newOrder })

  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = verifyPayment
