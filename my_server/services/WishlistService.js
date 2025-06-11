const expressAsyncHandler = require("express-async-handler");
const UserModel = require("../models/UserModel");

//@desc add product to wishlist for spisific user
//@route post /api/vi/wishlist
//@access protect user
exports.addProductToWishlist = expressAsyncHandler(async (req, res, next) => {
  const found = await UserModel.findByIdAndUpdate(
    req.user._id,
    { $addToSet: { wishlist: req.body.product } },
    { new: true }
  );
  res.status(201).json({
    status: "success",
    length: found.wishlist.length,
    data: found.wishlist,
  });
});

//@desc remove product from wishlist for spisific user
//@route delete /api/vi/wishlist/:productId
//@access protect user
exports.removeProductToWishlist = expressAsyncHandler(
  async (req, res, next) => {
    const found = await UserModel.findByIdAndUpdate(
      req.user._id,
      { $pull: { wishlist: req.params.productId } },
      { new: true }
    );
    res.status(200).json({
      status: "success",
      length: found.wishlist.length,
      data: found.wishlist,
    });
  }
);

//@desc get all product from wishlist for spisific user
//@route get /api/vi/wishlist/
//@access protect user
exports.getAllWishlist = expressAsyncHandler(async (req, res, next) => {
  const found = await UserModel.findById(req.user._id).populate("wishlist");
  res.status(200).json({
    status: "success",
    length: found.wishlist.length,
    wishlists: found.wishlist,
  });
});
