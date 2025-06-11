const mongoose = require("mongoose");
const productModel = require("./ProductModel");

const reviewSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    },
    rating: {
      type: Number,
      min: [1, "Rating cannot be less than 1.0"],
      max: [5, "Rating cannot be greater than 5.0"],
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "user",
      required: [true, "User Id required!"],
    },
    product: {
      type: mongoose.Schema.ObjectId,
      ref: "product",
      required: [true, "Product Id required!"],
    },
  },
  { timestamps: true }
);

// Populate user data before executing find queries
reviewSchema.pre(/^find/, function (next) {
  this.populate({
    path: "user",
    select: "name userImage",
  });
  next();
});

// Static method to calculate average rating and total rating quantity
reviewSchema.statics.calcRatingAvgAndSumRatingQuantity = async function (
  productId
) {
  const result = await this.aggregate([
    { $match: { product: productId } },
    {
      $group: {
        _id: "$product",
        ratingAvg: { $avg: "$rating" },
        Quantity: { $sum: 1 },
      },
    },
  ]);

  if (result.length > 0) {
    await productModel.findByIdAndUpdate(productId, {
      ratingsAverage: result[0].ratingAvg,
      ratingsQuantity: result[0].Quantity,
    });
  } else {
    await productModel.findByIdAndUpdate(productId, {
      ratingsAverage: 0,
      ratingsQuantity: 0,
    });
  }
};

// 🔄 تحديث القيم عند إضافة مراجعة جديدة
reviewSchema.post("save", async function () {
  await this.constructor.calcRatingAvgAndSumRatingQuantity(this.product);
});

// 🔄 تحديث القيم عند حذف مراجعة
reviewSchema.post("findOneAndDelete", async function (doc) {
  if (doc) {
    await doc.constructor.calcRatingAvgAndSumRatingQuantity(doc.product);
  }
});

// 🔄 تحديث القيم عند تعديل مراجعة
reviewSchema.post("findOneAndUpdate", async function (doc) {
  if (doc) {
    await doc.constructor.calcRatingAvgAndSumRatingQuantity(doc.product);
  }
});

const ReviewModel = mongoose.model("review", reviewSchema);
module.exports = ReviewModel;
