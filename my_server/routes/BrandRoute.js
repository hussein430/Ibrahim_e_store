const express = require("express");
const {
  getBrandValidation,
  updateBrandValidation,
  deleteBrandValidation,
  createBrandValidation,
} = require("../utils/validation/BrandValidation");
const {
  getBrand,
  getBrandById,
  deleteBrand,
  createBrand,
  updateBrand,
  uploadBrandImage,
  imageResize,
} = require("../services/BrandService");
const { protect, managePermission } = require("../services/AuthService");



const router = express.Router();



router
  .get("/", getBrand)
  .post(
    "/",
    protect,
    managePermission("admin", "manger"),
    uploadBrandImage,
    imageResize,
    createBrandValidation,
    createBrand
  );
router
  .get("/:id", getBrandValidation, getBrandById)
  .put(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    uploadBrandImage,
    imageResize,
    updateBrandValidation,
    updateBrand
  )
  .delete(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    deleteBrandValidation,
    deleteBrand
  );
module.exports = router;
