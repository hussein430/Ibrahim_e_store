const { param, body, validationResult } = require("express-validator");
const validationMiddleware = require("../../meddilewears/validationMiddleware");
const { default: slugify } = require("slugify");
const brandModel = require("../../models/BrandModel");
const { cheakId } = require("../cheakId");

exports.getBrandValidation = [
  param("id")
    .notEmpty()
    .withMessage("Brand ID is required!")
    .isMongoId()
    .withMessage("Invalid Brand ID format")
    .custom(async (id, { req }) => {
      await cheakId(brandModel, id, "Brand ID is Not found");
    }),
  validationMiddleware,
];

exports.createBrandValidation = [
  body("name")
    .notEmpty()
    .withMessage("Brand name can't be empty!")
    .isLength({ min: 2 })
    .withMessage("Brand name is too short")
    .isLength({ max: 30 })
    .withMessage("Brand name is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  validationMiddleware,
];

exports.updateBrandValidation = [
  ...exports.getBrandValidation,
  body("name")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Brand name is too short")
    .isLength({ max: 30 })
    .withMessage("Brand name is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  validationMiddleware,
];

exports.deleteBrandValidation = [...exports.getBrandValidation];
