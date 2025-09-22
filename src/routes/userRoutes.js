const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const {
  getProfile,
  updateProfile,
  changePassword,
  getUserById,
} = require("../controllers/userController");
const { validateUpdateProfile, validateChangePassword } = require("../validators/userValidators");

router.get("/profile", auth, getProfile);
router.put("/profile", auth, validateUpdateProfile, updateProfile);
router.put("/password", auth, validateChangePassword, changePassword);
router.get("/:id", auth, getUserById);

module.exports = router;