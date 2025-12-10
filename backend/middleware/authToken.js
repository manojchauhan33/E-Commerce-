
const jwt = require('jsonwebtoken');

async function authToken(req, res, next) {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "Please Login...!",
        success: false,
      });
    }

    jwt.verify(token, process.env.TOKEN_SECRET_KEY, function (err, decoded) {
      if (err) {
        return res.status(403).json({
          message: "Invalid or Expired Token",
          success: false,
        });
      }

      req.user = {
        _id: decoded._id,
        email: decoded.email,
      };
      req.userId = decoded._id;

      next();
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || "Server Error",
      success: false,
    });
  }
}

module.exports = authToken;
