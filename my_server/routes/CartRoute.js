const express = require("express");
const {
  addCartValidation,
} = require("../utils/validation/CartValidation");
const {
  getLoggedUserCart,
  applyCoupon,
  removeSpecificCartItem,
  addProductToCart,
  updateCartItemQuantity,
  clearCart,
} = require("../services/CartService");

const { protect, managePermission } = require("../services/AuthService");

const router = express.Router();

router.use(protect, managePermission("admin", "manager", "user"));
router.post("/applyCoupon", applyCoupon);
router
  .get("/", getLoggedUserCart)
  .post("/", addCartValidation, addProductToCart)
  .delete("/", clearCart);
router
  .put("/:itemId", updateCartItemQuantity)
  .delete("/:itemId", removeSpecificCartItem);

module.exports = router;