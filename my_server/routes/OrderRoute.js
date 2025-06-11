const express = require("express");
const {
  createCashOrder,
  getOrder,
  getSpeceficOrder,
  filterOrderForLoggedUser,
  updateOrderToDelivered,
  updateOrderToPaid,
  checkoutSession,
} = require("../services/OrderService");
const { protect, managePermission } = require("../services/AuthService");

const router = express.Router();

router.post("/:cartId", protect, managePermission("user"), createCashOrder);
router
  .get(
    "/",
    protect,
    managePermission("user", "admin"),
    filterOrderForLoggedUser,
    getOrder
  )
  .get("/:id", protect, managePermission("user"), getSpeceficOrder);
router
  .put("/:id/pay", updateOrderToPaid)
  .put("/:id/deliver", updateOrderToDelivered);

router.get(
  "/checkout-session/:cartId",
  protect,
  managePermission("user", "admin"),
  checkoutSession
);
module.exports = router;
