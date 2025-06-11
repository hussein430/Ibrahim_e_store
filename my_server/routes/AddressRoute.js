const express = require("express");
const { protect, managePermission } = require("../services/AuthService");
const {
  addAddress,
  removeAddress,
  getAllAddress,
} = require("../services/AddressService");
const {
  addAddressValidation,
  removeAddressValidation,
} = require("../utils/validation/AddressValidation");

const router = express.Router();

router
  .post(
    "/",
    protect,
    managePermission("user"),
    addAddressValidation,
    addAddress
  )
  .get("/", protect, managePermission("user"), getAllAddress);
router.delete(
  "/:addressId",
  protect,
  managePermission("user"),
  removeAddressValidation,
  removeAddress
);

module.exports = router;
