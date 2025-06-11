const express = require("express");
const {
  getCouponValidation,
  updateCouponValidation,
  deleteCouponValidation,
  createCouponValidation,
} = require("../utils/validation/CouponValidation");
const {
  getCoupon,
  getAllCoupon,
  deleteCoupon,
  updateCoupon,
  createCoupon,
} = require("../services/CouponService");

const { protect, managePermission } = require("../services/AuthService");

const router = express.Router();

router.use(protect, managePermission("admin", "manager"));
router.get("/", getAllCoupon).post("/", createCouponValidation, createCoupon);
router
  .get("/:id", getCouponValidation, getCoupon)
  .put("/:id", updateCouponValidation, updateCoupon)
  .delete("/:id", deleteCouponValidation, deleteCoupon);

module.exports = router;
