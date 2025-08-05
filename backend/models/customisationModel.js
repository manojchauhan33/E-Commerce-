const mongoose = require('mongoose');

const customPerfumeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  baseNote: { type: String, required: true },
  middleNote: { type: String, required: true },
  topNote: { type: String, required: true },
  intensity: {
    type: String,
    enum: ['light', 'medium', 'strong'],  // Define the valid values
    required: true
  },
  bottleSize: { type: String, required: true },
  bottleColor: { type: String, required: true },
  labelText: { type: String, default: '' },
  specialInstructions: { type: String, default: '' },
  quantity: { type: Number, default: 1 }
});

const CustomPerfume = mongoose.model('CustomPerfume', customPerfumeSchema);
module.exports = CustomPerfume;


