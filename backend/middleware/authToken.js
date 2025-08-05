// const jwt = require('jsonwebtoken');


// async function authToken(req, res, next) {
//     try {
//         const token = req.cookies?.token;

//         console.log("token", token);

//         if (!token) {
//             return res.status(401).json({
//                 message: "Please Login...!",
//                 error: true,
//                 success: false
//             });
//         }

//         jwt.verify(token, process.env.TOKEN_SECRET_KEY, function (err, decoded) {
//             if (err) {
//                 console.log("Error in auth:", err);
//                 return res.status(403).json({
//                     message: "Invalid or Expired Token",
//                     error: true,
//                     success: false
//                 });
//             }

//             console.log("decoded", decoded);

//             req.userId = decoded._id;  // Ensuring decoded is not undefined
//             next();
//         });

//     } catch (err) {
//         res.status(500).json({
//             message: err.message || "Server Error",
//             data: [],
//             error: true,
//             success: false
//         });
//     }
// }

// module.exports = authToken;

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
      req.userId = decoded._id; // For backward compatibility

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
