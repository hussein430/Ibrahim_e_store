const { body, param, validationResult } = require("express-validator");
const validationMiddleware = require("../../meddilewears/validationMiddleware");
const categoryModel = require("../../models/CategoryModel");
const { default: slugify } = require("slugify");
const { cheakId } = require("../cheakId");

exports.getSubCategoryValidation = [
  param("id")
    .notEmpty()
    .withMessage("Subcategory ID is required!")
    .isMongoId()
    .withMessage("Invalid Subcategory ID format"),
  validationMiddleware,
];
exports.createSubCategoryValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name can't be empty!")
    .isLength({ min: 3 })
    .withMessage("Subcategory name is too short")
    .isLength({ max: 30 })
    .withMessage("Subcategory name is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  body("category")
    .notEmpty()
    .withMessage("Category ID is required!")
    .isMongoId()
    .withMessage("Invalid Category ID format")
    .custom(async (id, { req }) => {
      await cheakId(categoryModel, id, "Category ID is Not found");

    }),
  validationMiddleware,
];

exports.updateSubCategoryValidation = [
  ...exports.getSubCategoryValidation,
  body("name")
    .optional()
    .isLength({ min: 3 })
    .withMessage("subCategory name is too short")
    .isLength({ max: 30 })
    .withMessage("subCategory name is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  body("category")
    .optional()
    .isMongoId()
    .withMessage("Invalid Category ID format")
    .custom(async (id, { req }) => {
      await cheakId(categoryModel, id, "Category ID is Not found");

    }),

  validationMiddleware,
];

exports.deleteSubCategoryValidation = [...exports.getSubCategoryValidation];
