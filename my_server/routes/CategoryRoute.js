const express = require("express");

const {
  getCategoryValidation,
  updateCategoryValidation,
  createCategoryValidation,
  deleteCategoryValidation,
} = require("../utils/validation/CategoryValidation");

const {
  getCategory,
  createCategory,
  getCategoryById,
  updateCategory,
  deleteCategory,
  uploadCategoryImage,
  imageResize,
} = require("../services/CategoryService");
const SubCategoryRoute = require("../routes/SubCategoryRoute");
const { protect, managePermission } = require("../services/AuthService");
const router = express.Router();

router.use("/:categoryId/subcategory", SubCategoryRoute);
router
  .get("/", getCategory)
  .post(
    "/",
    protect,
    managePermission("admin", "manger"),
    uploadCategoryImage,
    imageResize,
    createCategoryValidation,
    createCategory
  );
router
  .get("/:id", getCategoryValidation, getCategoryById)
  .put(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    uploadCategoryImage,
    imageResize,
    updateCategoryValidation,
    updateCategory
  )
  .delete(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    deleteCategoryValidation,
    deleteCategory
  );
module.exports = router;
