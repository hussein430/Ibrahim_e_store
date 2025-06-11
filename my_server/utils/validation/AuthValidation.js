const { param, body, validationResult } = require("express-validator");
const validationMiddleware = require("../../meddilewears/validationMiddleware");
const { default: slugify } = require("slugify");
const UserModel = require("../../models/UserModel");

exports.signUpAuthValidation = [
  body("name")
    .notEmpty()
    .withMessage("User name can't be empty!")
    .isLength({ min: 2 })
    .withMessage("User name is too short")
    .isLength({ max: 30 })
    .withMessage("User name is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  body("email")
    .notEmpty()
    .withMessage("Email can't be empty!")
    .isEmail()
    .withMessage("Invalid email format!")
    .custom((value) => {
      return UserModel.findOne({ email: value }).then((email) => {
        if (email) {
          return Promise.reject("email already taken");
        }
      });
    }),
  body("password")
    .notEmpty()
    .withMessage("password can't be empty!")
    .isStrongPassword()
    .withMessage("Password must be more stronger!")
    .isLength({ min: 6 })
    .withMessage("password too short!")
    .custom((value, { req }) => {
      if (value !== req.body.passwordConfirm) {
        throw new Error("password and conformation is not same!");
      }
      return true;
    }),
  body("passwordConfirm").notEmpty().withMessage("can't be empty"),
  validationMiddleware,
];

exports.signInAuthValidation = [
  body("email")
    .notEmpty()
    .withMessage("Email can't be empty!")
    .isEmail()
    .withMessage("Invalid email format!"),
  body("password")
    .notEmpty()
    .withMessage("password can't be empty!")
    .isStrongPassword()
    .withMessage("Password must be more stronger!")
    .isLength({ min: 6 })
    .withMessage("password too short!"),
  validationMiddleware,
];
exports.forgotPasswordAuthValidation = [
  body("email")
    .notEmpty()
    .withMessage("Email can't be empty!")
    .isEmail()
    .withMessage("Invalid email format!"),
  validationMiddleware,
];

exports.verifyCodeAuthValidation = [
  body("passwordResetCode")
    .notEmpty()
    .withMessage("code can't be empty!")
    .isLength({ min: 6 })
    .withMessage("code is 6 digits"),
  validationMiddleware,
];
exports.resetPasswordValidation = [
  body("email")
    .notEmpty()
    .withMessage("Email can't be empty!")
    .isEmail()
    .withMessage("Invalid email format!"),
  body("passwordConfirm")
    .notEmpty()
    .withMessage("confirm New Password can't be empty!"),
  body("newPassword")
    .notEmpty()
    .withMessage("password can't be empty!")
    .isStrongPassword()
    .withMessage("Password must be more stronger!")
    .isLength({ min: 6 })
    .withMessage("password too short!")
    .custom(async (value, { req }) => {
      const user = await UserModel.findOne({ email: req.body.email });
      if (req.body.newPassword !== req.body.passwordConfirm) {
        throw new Error("password and conformation is not same!");
      }
      return true;
    }),
  validationMiddleware,
];
