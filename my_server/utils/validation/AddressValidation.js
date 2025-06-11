const validationMiddleware = require("../../meddilewears/validationMiddleware");
const { body, param } = require("express-validator");
const UserModel = require("../../models/UserModel");
const { cheakId } = require("../cheakId");

exports.addAddressValidation = [
  body("title").notEmpty().withMessage("Address title can't be empty!"),
  body("details").notEmpty().withMessage("Address details can't be empty!"),
  body("phone")
    .notEmpty()
    .withMessage("Phone number can't be empty!")
    .isMobilePhone("ar-IQ")
    .withMessage("Invalid phone format!"),

  validationMiddleware,
];
exports.removeAddressValidation = [
  param("addressId")
    .notEmpty()
    .withMessage("Address ID is required!")
    .isMongoId()
    .withMessage("Invalid address ID format")
    .custom(async (id) => {
      const user = await UserModel.findOne({ "address._id": id });
      if (!user) {
        throw new Error("Address ID not found");
      }
    }),
  validationMiddleware,
];
