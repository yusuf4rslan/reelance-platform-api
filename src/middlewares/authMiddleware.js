const config = require("../config/config");
const { verifyToken } = require("../utils/jwt");
const User = require("../models/User");

const auth = async (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;

  if (!token) {
    return res.status(401).json({ message: "Authorization token missing" });
  }

  const decoded = verifyToken(token, config.jwt.accessSecret);
  if (!decoded || !decoded.userId) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  try {
    const user = await User.findById(decoded.userId).select("+password");
    if (!user) return res.status(401).json({ message: "User not found" });
    if (decoded.iat && user.changedPasswordAfter(decoded.iat)) {
      return res
        .status(401)
        .json({ message: "Password recently changed. Please login again." });
    }
    req.userId = user._id.toString();
    req.userRole = user.role;
    next();
  } catch (e) {
    return res.status(401).json({ message: "Authentication failed" });
  }
};

const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!req.userRole || !roles.includes(req.userRole)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };

module.exports = auth;
module.exports.requireRole = requireRole;
