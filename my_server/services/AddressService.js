const expressAsyncHandler = require("express-async-handler");
const UserModel = require("../models/UserModel");

//@desc add address to spisific user
//@route post /api/v1/address
//@access protect user
exports.addAddress = expressAsyncHandler(async (req, res, next) => {
  const found = await UserModel.findByIdAndUpdate(
    req.user._id,
    { $addToSet: { address: req.body } },
    { new: true }
  );
  res.status(201).json({
    status: "success",
    length: found.address.length,
    data: found.address,
  });
});

//@desc remove address from spisific user
//@route delete /api/v1/address/:addressId
//@access protect user
exports.removeAddress = expressAsyncHandler(async (req, res, next) => {
  const found = await UserModel.findByIdAndUpdate(
    req.user._id,
    { $pull: { address: { _id: req.params.addressId } } },
    { new: true }
  );
  res.status(200).json({
    status: "success",
    length: found.address.length,
    data: found.address,
  });
});

//@desc get all address from spisific user
//@route get /api/v1/address/
//@access protect user
exports.getAllAddress = expressAsyncHandler(async (req, res, next) => {
  const found = await UserModel.findById(req.user._id).populate("address");
  res.status(200).json({
    status: "success",
    length: found.address.length,
    data: found.address,
  });
});
