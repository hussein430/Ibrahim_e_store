const express = require("express");
const { protect, managePermission } = require("../services/AuthService");
const {
  addProductToWishlist,
  removeProductToWishlist,
  getAllWishlist,
} = require("../services/WishlistService");
const {
  addWishlistValidation,
  removeWishlistValidation,
} = require("../utils/validation/WishlistValidation");

const router = express.Router();

router
  .post(
    "/",
    protect,
    managePermission("user", "admin"),
    addWishlistValidation,
    addProductToWishlist
  )
  .get("/", protect, managePermission("user", "admin"), getAllWishlist);
router.delete(
  "/:productId",
  protect,
  removeWishlistValidation,
  removeProductToWishlist,
  managePermission("user", "admin")
);

module.exports = router;
