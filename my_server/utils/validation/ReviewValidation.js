const { param, body, validationResult } = require("express-validator");
const validationMiddleware = require("../../meddilewears/validationMiddleware");
const UserModel = require("../../models/UserModel");
const productModel = require("../../models/ProductModel");
const ReviewModel = require("../../models/ReviewModel");
const { cheakId } = require("../cheakId");

exports.getReviewValidation = [
  param("id")
    .notEmpty()
    .withMessage("Review ID is required!")
    .isMongoId()
    .withMessage("Invalid Review ID format")
    .custom(async (id, { req }) => {
      await cheakId(ReviewModel, id, "Review ID is Not found");
    }),
  validationMiddleware,
];

exports.createReviewValidation = [
  body("tatil").optional(),
  body("rating")
    .notEmpty()
    .withMessage("ratingcan't be empty!")
    .isLength({ min: 1 })
    .withMessage("Rating can not be less then 1.0")
    .isLength({ max: 5 })
    .withMessage("Rating can not be greater then 5.0"),
  body("user")
    .notEmpty()
    .withMessage("User ID is required!")
    .isMongoId()
    .withMessage("Invalid User ID format")
    .custom(async (id, { req }) => {
      await cheakId(UserModel, id, "User ID is Not found");
    })
    .custom(async (id, { req }) => {

      if (req.body.user.toString() != req.user._id.toString()) {
        throw new Error(
          "You are not allowed to comment please contact support"
        );
      }
    }),
  body("product")
    .notEmpty()
    .withMessage("Product ID is required!")
    .isMongoId()
    .withMessage("Invalid Product ID format")
    .custom(async (id, { req }) => {
      await cheakId(productModel, id, "Product ID is Not found");
    })
    .custom(async (id, { req }) => {
      const found = await ReviewModel.findOne({
        user: req.user._id,
        product: req.body.product,
      });
      if (found) {
        throw new Error("You rated this product before!");
      }
    }),
  validationMiddleware,
];

exports.updateReviewValidation = [
  ...exports.getReviewValidation,
  body("title")
    .optional()
    .custom(async (title, { req }) => {
      const found = await ReviewModel.findById(req.params.id);
      if (found.user._id.toString() !== req.user._id.toString()) {
        throw new Error("This Review does not belong to you!");
      }
    }),
  body("rating")
    .custom(async (title, { req }) => {
      const found = await ReviewModel.findById(req.params.id);
      if (found.user._id.toString() !== req.user._id.toString()) {
        throw new Error("This Review does not belong to you!");
      }
    })
    .optional()
    .isLength({ min: 1 })
    .withMessage("Rating can not be less then 1.0")
    .isLength({ max: 5 })
    .withMessage("Rating can not be greater then 5.0"),
  body("user")
    .optional()
    .isMongoId()
    .withMessage("Invalid User ID format")
    .custom(async (id, { req }) => {
      await cheakId(UserModel, id, "User ID is Not found");
    }),
  body("product")
    .optional()
    .isMongoId()
    .withMessage("Invalid Product ID format")
    .custom(async (id, { req }) => {
      await cheakId(productModel, id, "Product ID is Not found");
    }),
  validationMiddleware,
];

exports.deleteReviewValidation = [
  param("id")
    .notEmpty()
    .withMessage("Review ID is required!")
    .isMongoId()
    .withMessage("Invalid Review ID format")
    .custom(async (id, { req }) => {
      const found = await ReviewModel.findById(req.params.id);
      if (req.user.role === "user") {
        if (found.user.toString() !== req.user._id.toString()) {
          throw new Error("This Review does not belong to you!");
        }
      }
    }),
  validationMiddleware,
];
