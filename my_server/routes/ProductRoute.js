const express = require("express");
const {
  getProduct,
  createProduct,
  getProductById,
  deleteProduct,
  updateProduct,
  uploadImages,
  imageResize,
} = require("../services/ProductService");
const {
  createProductValidation,
  updateProductValidation,
  deleteProductValidation,
  getProductValidation,
} = require("../utils/validation/ProductValidation");
const { protect, managePermission } = require("../services/AuthService");
const router = express.Router();
const ReviewRoute = require("../routes/ReviewRoute");
router.use("/:productId/review", ReviewRoute);
router
  .get("/", getProduct)
  .post(
    "/",
    protect,
    managePermission("admin", "manger"),
    uploadImages,
    imageResize,
    createProductValidation,
    createProduct
  );
router
  .get("/:id", getProductValidation, getProductById)
  .put(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    uploadImages,
    imageResize,
    updateProductValidation,
    updateProduct
  )
  .delete(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    deleteProductValidation,
    deleteProduct
  );
module.exports = router;
