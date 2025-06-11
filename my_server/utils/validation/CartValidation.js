const { param, body, validationResult } = require("express-validator");
const validationMiddleware = require("../../meddilewears/validationMiddleware");
const { cheakId } = require("../cheakId");
const productModel = require("../../models/ProductModel");
const CartModel = require("../../models/CartModel");

exports.getCartValidation = [
  param("id")
    .notEmpty()
    .withMessage("cart ID is required!")
    .isMongoId()
    .withMessage("Invalid cart ID format")
    .custom(async (id, { req }) => {
      await cheakId(CartModel, id, "Cart ID is Not found");
    }),
  validationMiddleware,
];

exports.addCartValidation = [
  body("productId")
    .notEmpty()
    .withMessage("product ID is required!")
    .isMongoId()
    .withMessage("Invalid product ID format")
    .custom(async (id, { req }) => {
      await cheakId(productModel, id, "Cart ID is Not found");
    }),
  body("color").notEmpty().withMessage("Color is required!"),
  validationMiddleware,
];
