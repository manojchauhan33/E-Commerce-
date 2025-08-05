// forgotPasswordController.js
const userModel = require("../../models/userModel")
const jwt = require("jsonwebtoken")
const nodemailer = require("nodemailer")

const forgotPasswordController = async (req, res) => {
  try {
    const { email } = req.body

    const user = await userModel.findOne({ email })
    if (!user) return res.status(404).json({ message: "User not found", success: false })

    const token = jwt.sign({ id: user._id }, process.env.TOKEN_SECRET_KEY, { expiresIn: "15m" })

    const resetLink = `http://localhost:3000/reset-password/${user._id}/${token}`

    // Setup nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset",
      html: `<p>Click <a href="${resetLink}">here</a> to reset your password. Link expires in 15 minutes.</p>`,
    })

    res.json({ success: true, message: "Reset link sent to your email" })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

module.exports = forgotPasswordController
