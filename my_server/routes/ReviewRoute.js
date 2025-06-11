const express = require("express");
const {
  getReview,
  getReviewById,
  deleteReview,
  createReview,
  updateReview,
  setProductID,
  createReviewFilter,
} = require("../services/ReviewService");

const { protect, managePermission } = require("../services/AuthService");
const {
  updateReviewValidation,
  createReviewValidation,
  deleteReviewValidation,
  getReviewValidation,
} = require("../utils/validation/ReviewValidation");
const router = express.Router({ mergeParams: true });

router
  .get("/", createReviewFilter, getReview)
  .post(
    "/",
    protect,
    managePermission("user", "admin"),
    setProductID,
    createReviewValidation,
    createReview
  );
router
  .get("/:id", getReviewValidation, getReviewById)
  .put(
    "/:id",
    protect,
    managePermission("user", "admin"),
    updateReviewValidation,
    updateReview
  )
  .delete(
    "/:id",
    protect,
    managePermission("admin", "manger", "user"),
    deleteReviewValidation,
    deleteReview
  );

module.exports = router;
