const express = require("express");
const {
  getUserValidation,
  updateUserValidation,
  deleteUserValidation,
  createUserValidation,
  updateUserPasswordValidation,
  updateMyPasswordValidation,
  updateMyDataValidation,
} = require("../utils/validation/UserValidation");
const {
  getUser,
  getUserById,
  deleteUser,
  createUser,
  updateUser,
  updateUserPassword,
  uploadUserImage,
  imageResize,
  getMyData,
  updateMyPassword,
  updateMyData,
  deleteMyAccount,
} = require("../services/UserService");
const { protect, managePermission } = require("../services/AuthService");

const router = express.Router();
router.get("/getmydata", protect, getMyData, getUserById);
router.put(
  "/updatemypassword",
  protect,
  updateMyPasswordValidation,
  updateMyPassword
);
router.put("/updatemydata", protect, updateMyDataValidation, updateMyData);
router.delete("/deletemyaccount", protect, deleteMyAccount);

router.put(
  "/changepassword/:id",
  protect,
  managePermission("admin", "manger"),
  updateUserPasswordValidation,
  updateUserPassword
);

router
  .get("/", protect, managePermission("admin", "manger"), getUser)
  .post(
    "/",
    protect,
    managePermission("admin", "manger"),
    createUserValidation,
    uploadUserImage,
    imageResize,
    createUser
  );
router
  .get(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    getUserValidation,
    getUserById
  )
  .put(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    updateUserValidation,
    uploadUserImage,
    imageResize,
    updateUser
  )
  .delete(
    "/:id",
    protect,
    managePermission("admin", "manger"),
    deleteUserValidation,
    deleteUser
  );
module.exports = router;
