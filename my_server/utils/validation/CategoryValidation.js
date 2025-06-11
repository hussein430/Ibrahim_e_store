const { param, body, validationResult } = require("express-validator");
const validationMiddleware = require("../../meddilewears/validationMiddleware");
const { default: slugify } = require("slugify");
const categoryModel = require("../../models/CategoryModel");
const { cheakId } = require("../cheakId");

exports.getCategoryValidation = [
  param("id")
    .notEmpty()
    .withMessage("Category ID is required!")
    .isMongoId()
    .withMessage("Invalid Category ID format")
    .custom(async (id, { req }) => {
      await cheakId(categoryModel, id, "Cayegory ID is Not found");

    }),
  validationMiddleware,
];

exports.createCategoryValidation = [
  body("name")
    .notEmpty()
    .withMessage("Category name can't be empty!")
    .isLength({ min: 3 })
    .withMessage("Category name is too short")
    .isLength({ max: 30 })
    .withMessage("Category name is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),

  validationMiddleware,
];

exports.updateCategoryValidation = [
  ...exports.getCategoryValidation,
  body("name")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Category name is too short")
    .isLength({ max: 30 })
    .withMessage("Category name is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  validationMiddleware,
];

exports.deleteCategoryValidation = [...exports.getCategoryValidation];
