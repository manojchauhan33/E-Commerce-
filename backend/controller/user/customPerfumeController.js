const CustomPerfume = require('../../models/customisationModel'); // Import model

// Controller to get all custom perfumes for a user
const getCustomPerfumes = async (req, res) => {
  try {
    const userEmail = req.user.email; // Ensure user is authenticated
    const customPerfumes = await CustomPerfume.find({ email: userEmail }).sort({ createdAt: -1 });

    if (customPerfumes.length === 0) {
      return res.status(200).json({ success: true, message: 'No custom perfumes found.' });
    }

    res.status(200).json({ success: true, customPerfumes });
  } catch (err) {
    console.error('Error fetching custom perfumes:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch custom perfumes' });
  }
};

module.exports = { getCustomPerfumes };
