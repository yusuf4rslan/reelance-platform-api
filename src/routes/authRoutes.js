const express = require("express");
const router = express.Router();
const {
  register,
  login,
  refresh,
  logout,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");
const {
  validateRegister,
  validateLogin,
} = require("../validators/authValidation");
const {
  validateForgotPassword,
  validateResetPassword,
} = require("../validators/validation");

router.post("/register", validateRegister, register);

router.post("/login", validateLogin, login);

router.post("/refresh", refresh);

router.post("/logout", logout);

router.post("/forgot-password", validateForgotPassword, forgotPassword);
router.post("/reset-password", validateResetPassword, resetPassword);

module.exports = router;
