const validationMiddleware = require("../../meddilewears/validationMiddleware");
const { body ,param} = require("express-validator");
const productModel = require("../../models/ProductModel");
const { cheakId } = require("../cheakId");
exports.addWishlistValidation = [
  body("product")
    .notEmpty()
    .withMessage("Product Id required!")
    .isMongoId()
    .withMessage("Invalid Product ID format")
    .custom(async (id, { req }) => {
      await cheakId(productModel, id, "Product ID is Not found");
    }),
  validationMiddleware,
];

exports.removeWishlistValidation = [
  param("productId")
    .notEmpty()
    .withMessage("Product Id required!")
    .isMongoId()
    .withMessage("Invalid Product ID format")
    .custom(async (id, { req }) => {
      await cheakId(productModel, id, "Product ID is Not found");
    }),
  validationMiddleware,
];