const express = require("express");
const {
  signUpAuthValidation,
  signInAuthValidation,
  forgotPasswordAuthValidation,
  verifyCodeAuthValidation,
  resetPasswordValidation,
} = require("../utils/validation/AuthValidation");
const {
  signUp,
  signIn,
  protect,
  forgotPassword,
  verifyPasswordCode,
  resetPassword,
} = require("../services/AuthService");

const router = express.Router();
router.post("/signup", signUpAuthValidation, signUp);
router.post("/signin", signInAuthValidation, signIn);
router.post("/forgotpassword", forgotPasswordAuthValidation, forgotPassword);
router.post("/verifyresetcode", verifyCodeAuthValidation, verifyPasswordCode);
router.put("/resetpassword", resetPasswordValidation, resetPassword);
module.exports = router;
