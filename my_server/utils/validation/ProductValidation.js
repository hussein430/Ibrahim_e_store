const { param, body, validationResult } = require("express-validator");
const validationMiddleware = require("../../meddilewears/validationMiddleware");
const categoryModel = require("../../models/CategoryModel");
const subCategoryModel = require("../../models/SubCategoryModel");
const brandModel = require("../../models/BrandModel");
const { default: slugify } = require("slugify");
const productModel = require("../../models/ProductModel");
const { cheakId } = require("../cheakId");

exports.getProductValidation = [
  param("id")
    .notEmpty()
    .withMessage("Product ID is required!")
    .isMongoId()
    .withMessage("Invalid Product ID format")
    .custom(async (id, { req }) => {
      await cheakId(productModel, id, "Product ID is Not found");
    }),
  validationMiddleware,
];

exports.createProductValidation = [
  body("title")
    .notEmpty()
    .withMessage("Title can't be empty!")
    .isLength({ min: 3 })
    .withMessage("Title is too short")
    .isLength({ max: 200 })
    .withMessage("Title is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  body("description")
    .notEmpty()
    .withMessage("Description can't be empty!")
    .isLength({ min: 10 })
    .withMessage("Description is too short")
    .isLength({ max: 400 })
    .withMessage("Description is too long"),
  body("quantity")
    .isNumeric()
    .withMessage("Quantity must be a number")
    .notEmpty()
    .withMessage("Quantity can't be empty!")
    .isLength({ min: 1 })
    .withMessage("Quantity is too short"),
  body("sold")
    .isNumeric()
    .withMessage("Sold count must be a number")
    .optional(),
  body("price")
    .isNumeric()
    .withMessage("Price must be a number")
    .notEmpty()
    .withMessage("Price can't be empty!")
    .isLength({ max: 10 })
    .withMessage("Price is too long")
    .isLength({ min: 1 })
    .withMessage("Price is too short"),
  body("priceAfterDiscount")
    .isNumeric()
    .withMessage("Price must be a number")
    .optional()
    .custom((value, { req }) => {
      if (value >= req.body.price) {
        throw new Error("Discount must be less than the actual price");
      }
      return true;
    }),
  body("colors").isArray().optional().withMessage("Colors must be an array"),
  body("imageCover").notEmpty().withMessage("Description can't be empty!"),
  body("images").isArray().optional().withMessage("Images must be an array"),
  body("category")
    .notEmpty()
    .withMessage("Category ID is required!")
    .isMongoId()
    .withMessage("Invalid Category ID format")
    .custom(async (id, { req }) => {
      await cheakId(categoryModel, id, "Category ID is Not found");
    }),
  body("subcategory")
    .optional()
    .isArray()
    .isMongoId()
    .withMessage("Invalid Sucategory ID format")
    //check if subCategory in DB of subCategory
    .custom(async (subCatecoryID, { req }) => {
      const found = await subCategoryModel.find({
        _id: { $exists: true, $in: subCatecoryID },
      });
      if (found.length < 1 || found.length < subCatecoryID.length) {
        throw new Error("Sub category ID is Not found");
      }
    })
    .custom(async (subCategoryIDs, { req }) => {
      // البحث عن جميع SubCategories المرتبطة بـ category
      const found = await subCategoryModel.find({
        category: req.body.category,
      });

      if (!found.length) {
        throw new Error("No subcategories found for the given category.");
      }

      // استخراج قائمة الـ IDs
      const validSubCategoryIds = found.map((subCategory) =>
        subCategory._id.toString()
      );

      // التحقق من أن كل subCategoryID موجود في القائمة
      const invalidIds = subCategoryIDs.filter(
        (id) => !validSubCategoryIds.includes(id)
      );

      if (invalidIds.length > 0) {
        throw new Error(
          `The following subcategory IDs do not belong to the given category: ${invalidIds.join(
            ", "
          )}`
        );
      }

      return true;
    }),
  body("brand")
    .optional()
    .isMongoId()
    .withMessage("Invalid Brand ID format")
    //check if brand in DB of subCategory
    .custom(async (brandID, { req }) => {
      const found = await brandModel.find({
        _id: { $exists: true, $in: brandID },
      });
      if (found.length < 1) {
        throw new Error("Brand ID is Not found");
      }
    }),
  body("avgRating")
    .optional()
    .isNumeric()
    .withMessage("Average rating must be a number")
    .isLength({ max: 5 })
    .withMessage("Average rating is too long")
    .isLength({ min: 1 })
    .withMessage("Average rating is too short"),
  body("ratingCount")
    .optional()
    .isNumeric()
    .withMessage("Rating count must be a number"),
  validationMiddleware,
];

exports.updateProductValidation = [
  ...exports.getProductValidation,
  body("title")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Title is too short")
    .isLength({ max: 200 })
    .withMessage("Title is too long")
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  body("description")
    .optional()
    .isLength({ min: 10 })
    .withMessage("Description is too short")
    .isLength({ max: 400 })
    .withMessage("Description is too long"),
  body("quantity")
    .isNumeric()
    .withMessage("Quantity must be a number")
    .optional()
    .isLength({ min: 1 })
    .withMessage("Quantity is too short"),
  body("sold")
    .isNumeric()
    .withMessage("Sold count must be a number")
    .optional(),
  body("price")
    .isNumeric()
    .withMessage("Price must be a number")
    .optional()
    .isLength({ max: 10 })
    .withMessage("Price is too long")
    .isLength({ min: 1 })
    .withMessage("Price is too short"),
  body("priceAfterDiscount")
    .isNumeric()
    .withMessage("Price must be a number")
    .optional()
    .custom((value, { req }) => {
      if (value >= req.body.price) {
        throw new Error("Discount must be less than the actual price");
      }
      return true;
    }),
  body("colors").isArray().optional().withMessage("Colors must be an array"),
  body("imageCover").optional(),
  body("images").isArray().optional().withMessage("Images must be an array"),
  body("category")
    .optional()
    .isMongoId()
    .withMessage("Invalid Category ID format")
    .custom(async (id, { req }) => {
      await cheakId(categoryModel, id, "Category ID is Not found");
    }),
  body("subcategory")
    .optional()
    .isArray()
    .isMongoId()
    .withMessage("Invalid Sucategory ID format")
    //check if subCategory in DB of subCategory
    .custom(async (subCatecoryID, { req }) => {
      const found = await subCategoryModel.find({
        _id: { $exists: true, $in: subCatecoryID },
      });
      if (found.length < 1 || found.length < subCatecoryID.length) {
        throw new Error("Sub category ID is Not found");
      }
    })
    .custom(async (subCategoryIDs, { req }) => {
      // البحث عن جميع SubCategories المرتبطة بـ category
      const found = await subCategoryModel.find({
        category: req.body.category,
      });

      if (!found.length) {
        throw new Error("No subcategories found for the given category.");
      }

      // استخراج قائمة الـ IDs
      const validSubCategoryIds = found.map((subCategory) =>
        subCategory._id.toString()
      );

      // التحقق من أن كل subCategoryID موجود في القائمة
      const invalidIds = subCategoryIDs.filter(
        (id) => !validSubCategoryIds.includes(id)
      );

      if (invalidIds.length > 0) {
        throw new Error(
          `The following subcategory IDs do not belong to the given category: ${invalidIds.join(
            ", "
          )}`
        );
      }

      return true;
    }),
  body("brand")
    .optional()
    .isMongoId()
    .withMessage("Invalid Brand ID format")
    //check if brand in DB of subCategory
    .custom(async (brandID, { req }) => {
      const found = await brandModel.find({
        _id: { $exists: true, $in: brandID },
      });
      if (found.length < 1) {
        throw new Error("Brand ID is Not found");
      }
    }),
  body("avgRating")
    .optional()
    .isNumeric()
    .withMessage("Average rating must be a number")
    .isLength({ max: 5 })
    .withMessage("Average rating is too long")
    .isLength({ min: 1 })
    .withMessage("Average rating is too short"),
  body("ratingCount")
    .optional()
    .isNumeric()
    .withMessage("Rating count must be a number"),
  validationMiddleware,
];

exports.deleteProductValidation = [...exports.getProductValidation];
