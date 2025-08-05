const mongoose = require('mongoose');

// Regular expression for validating phone number (example: 10 digits)
const phoneRegex = /^[0-9]{10}$/;
// Regular expression for validating email format
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: {
        type: String,
        unique: true,
        required: true,
        match: [emailRegex, 'Please enter a valid email address'], // Email validation regex
    },
    phone: {
        type: String,
        required: true,
        match: [phoneRegex, 'Please enter a valid 10-digit phone number'], // Phone validation regex
    },
    password: { type: String, required: true },
    profilePic: { type: String, default: "" },
    address: { type: String, required: true },
    role: { type: String, default: "GENERAL", enum: ['GENERAL', 'ADMIN'] }, // Restrict role values to 'GENERAL' or 'ADMIN'
}, {
    timestamps: true
});

const userModel = mongoose.model("User", userSchema); // Capital 'User'

module.exports = userModel;


