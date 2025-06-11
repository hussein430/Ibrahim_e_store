const { body ,param} = require("express-validator");
const validationMiddleware = require("../../meddilewears/validationMiddleware");
const CouponModel = require("../../models/CouponModel");
const { cheakId } = require("../cheakId");

exports.getCouponValidation = [
  param("id")
    .notEmpty()
    .withMessage("Coupon ID is required!")
    .isMongoId()
    .withMessage("Invalid Coupon ID format")
    .custom(async (id, { req }) => {
      await cheakId(CouponModel, id, "Coupon ID is Not found");
    }),
  validationMiddleware,
];
exports.updateCouponValidation = [
  ...exports.getCouponValidation,
  body("name")
    .optional()
    .isString()
    .withMessage("Coupon name must be a string"),

  body("expire")
    .optional()
    .isISO8601()
    .withMessage("Invalid date format! Use YYYY-MM-DD")
    .custom((value) => {
      const expireDate = new Date(value);
      if (expireDate < new Date()) {
        throw new Error("Expire date must be in the future!");
      }
      return true;
    }),
  body("discount")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Discount must be a positive number!"),
  validationMiddleware, // Ensure the validation middleware is executed]
];
exports.createCouponValidation = [
  body("name")
    .notEmpty()
    .withMessage("Coupon name is required!")
    .isString()
    .withMessage("Coupon name must be a string")
    .custom(async (value) => {
      const found = await CouponModel.findOne({ name: value });
      if (found) {
        throw new Error("Coupon name must be unique!");
      }
      return true;
    }),
  body("expire")
    .notEmpty()
    .withMessage("Coupon expire date is required!")
    .isISO8601()
    .withMessage("Invalid date format! Use YYYY-MM-DD")
    .custom((value) => {
      const expireDate = new Date(value);
      if (expireDate < new Date()) {
        throw new Error("Expire date must be in the future!");
      }
      return true;
    }),

  body("discount")
    .notEmpty()
    .withMessage("Coupon discount is required!")
    .isFloat({ gt: 0 })
    .withMessage("Discount must be a positive number!"),

  validationMiddleware, // Ensure the validation middleware is executed
];
exports.deleteCouponValidation = [...exports.getCouponValidation];
