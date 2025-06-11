const ReviewModel = require("../models/ReviewModel");
const operation = require("./Operation");

//if user does not enter category id in body get id from params
exports.setProductID = (req, res, next) => {
  if (!req.body.product) {
    req.body.product = req.params.productId;
    req.body.user = req.user._id;
  }
  next();
};
//for get all reviews base on product id
exports.createReviewFilter = (req, res, next) => {
  let filterObject = {};

  if (req.params.productId) {
    filterObject = { product: req.params.productId };
  }
  req.filterObj = filterObject;
  next();
};

//@desc get all review
//@route get /api/v1/review
//@access public
exports.getReview = operation.getAllData(ReviewModel);

//@desc get brand by Id
//@route get /api/v1/brand/:id
//@access public
exports.getReviewById = operation.getById(ReviewModel);

//@desc create new review
//@route post /api/v1/review
//@access protect user
exports.createReview = operation.createData(ReviewModel);

//@desc update review by Id
//@route put /api/v1/review/:id
//@access protect user
exports.updateReview = operation.updateById(ReviewModel);

//@desc update review by Id
//@route delete /api/v1/review/:id
//@access private admin+manger+user
exports.deleteReview = operation.deleteById(ReviewModel);
