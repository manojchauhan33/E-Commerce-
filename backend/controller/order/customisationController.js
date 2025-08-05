const CustomisationModel = require("../../models/customisationModel");

const createCustomPerfume = async (req, res) => {
  try {
    const newCustomPerfume = new CustomisationModel(req.body);
    await newCustomPerfume.save();
    res.status(201).json({ success: true, message: "Custom perfume created successfully" });
  } catch (error) {
    console.error("Error creating custom perfume:", error);
    res.status(500).json({ success: false, message: "Failed to create custom perfume" });
  }
};

module.exports = { createCustomPerfume };
