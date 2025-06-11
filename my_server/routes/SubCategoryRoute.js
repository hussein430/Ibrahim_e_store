const { protect, managePermission } = require("../services/AuthService");
const {
  getSubCategory,
  getSubCategoryById,
  updateSubCayegory,
  deleteSubCategory,
  createSubCategory,
  setCategoryID,
  createSubcategoryFilter,
} = require("../services/SubCategoryService");

const {
  getSubCategoryValidation,
  updateSubCategoryValidation,
  deleteSubCategoryValidation,
  createSubCategoryValidation,
} = require("../utils/validation/SubCategoryValidation");
const express = require("express");
const router = express.Router({ mergeParams: true });

router
  .get("/", createSubcategoryFilter, getSubCategory)
  .post(
    "/",
    protect,
    managePermission("admin", "manger"),
    setCategoryID,
    createSubCategoryValidation,
    createSubCategory
  );
router
  .get("/:id", getSubCategoryValidation, getSubCategoryById)
  .put(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    updateSubCategoryValidation,
    updateSubCayegory
  )
  .delete(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    deleteSubCategoryValidation,
    deleteSubCategory
  );
module.exports = router;
