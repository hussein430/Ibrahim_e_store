const { param, body, validationResult } = require("express-validator");
const validationMiddleware = require("../../meddilewears/validationMiddleware");
const { default: slugify } = require("slugify");
const UserModel = require("../../models/UserModel");
const bcrypt = require("bcryptjs");

exports.getUserValidation = [
  param("id")
    .notEmpty()
    .withMessage("User ID is required!")
    .isMongoId()
    .withMessage("Invalid User ID format"),
  validationMiddleware,
];

exports.createUserValidation = [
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
  body("phone")
    .notEmpty()
    .withMessage("Phone number can't be empty!")
    .isMobilePhone("ar-IQ")
    .withMessage("Invalid phone format!")
    .custom((value) => {
      return UserModel.findOne({ phone: value }).then((phone) => {
        if (phone) {
          return Promise.reject("phone already taken");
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
  body("role").optional().isString().withMessage("must be String!"),
  body("active").optional().isBoolean().withMessage("must be Boolean!"),
  validationMiddleware,
];

exports.updateUserValidation = [
  ...exports.getUserValidation,
  body("name")
    .optional()
    .isLength({ min: 2 })
    .withMessage("User name is too short")
    .isLength({ max: 30 })
    .withMessage("User name is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  body("email")
    .optional()
    .isEmail()
    .withMessage("Invalid email format!")
    .custom((value) => {
      return UserModel.findOne({ email: value }).then((email) => {
        if (email) {
          return Promise.reject("email already taken");
        }
      });
    }),
  body("phone")
    .optional()
    .isMobilePhone("ar-IQ")
    .withMessage("Invalid phone format!")
    .custom((value) => {
      return UserModel.findOne({ phone: value }).then((phone) => {
        if (phone) {
          return Promise.reject("phone already taken");
        }
      });
    }),
  body("role").optional().isString().withMessage("must to be String!"),
  body("active").optional().isBoolean().withMessage("must to be Boolean!"),
  validationMiddleware,
];

exports.updateUserPasswordValidation = [
  ...exports.getUserValidation,
  body("oldPassword").notEmpty().withMessage("old Password can't be empty!"),
  body("passwordConfirm")
    .notEmpty()
    .withMessage("confirm New Password can't be empty!"),
  body("password")
    .notEmpty()
    .withMessage("password can't be empty!")
    .isStrongPassword()
    .withMessage("Password must be more stronger!")
    .isLength({ min: 6 })
    .withMessage("password too short!")
    .custom(async (value, { req }) => {
      const user = await UserModel.findById(req.params.id);
      if (!user) {
        throw new Error("can not find this user!");
      }
      const isPassword = await bcrypt.compare(
        req.body.oldPassword,
        user.password
      );
      if (!isPassword) {
        throw new Error("password is not correct !");
      }
      if (req.body.password !== req.body.passwordConfirm) {
        throw new Error("password and conformation is not same!");
      }
      return true;
    }),
  validationMiddleware,
];

exports.updateMyPasswordValidation = [
  body("oldPassword").notEmpty().withMessage("old Password can't be empty!"),
  body("passwordConfirm")
    .notEmpty()
    .withMessage("confirm New Password can't be empty!"),
  body("password")
    .notEmpty()
    .withMessage("password can't be empty!")
    .isStrongPassword()
    .withMessage("Password must be more stronger!")
    .isLength({ min: 6 })
    .withMessage("password too short!")
    .custom(async (value, { req }) => {
      await cheakId(UserModel, req.user._id, "User ID is Not found");
      const isPassword = await bcrypt.compare(
        req.body.oldPassword,
        user.password
      );
      if (!isPassword) {
        throw new Error("password is not correct !");
      }
      if (req.body.password !== req.body.passwordConfirm) {
        throw new Error("password and conformation is not same!");
      }
      return true;
    }),
  validationMiddleware,
];

exports.updateMyDataValidation = [
  body("name")
    .optional()
    .isLength({ min: 2 })
    .withMessage("User name is too short")
    .isLength({ max: 30 })
    .withMessage("User name is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  body("email")
    .optional()
    .isEmail()
    .withMessage("Invalid email format!")
    .custom((value) => {
      return UserModel.findOne({ email: value }).then((email) => {
        if (email) {
          return Promise.reject("email already taken");
        }
      });
    }),
  body("phone")
    .optional()
    .isMobilePhone("ar-IQ")
    .withMessage("Invalid phone format!")
    .custom((value) => {
      return UserModel.findOne({ phone: value }).then((phone) => {
        if (phone) {
          return Promise.reject("phone already taken");
        }
      });
    }),
  validationMiddleware,
];

exports.deleteUserValidation = [...exports.getUserValidation];
