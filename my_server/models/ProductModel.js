const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "title required!"],
      maxlength: [200, "Too long title"],
      minlength: [3, "Too short title"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, "description required!"],
      maxlength: [400, "Too long description"],
      minlength: [10, "Too short description"],
    },
    quantity: {
      type: Number,
      min: [1, "Too short quantity"],
      required: [true, "quantity required!"],
      trim: true,
    },
    sold: {
      type: Number,
      default: 0,
      trim: true,
    },
    price: {
      type: Number,
      min: [1, "Too less price"],
      required: [true, "price required!"],
      trim: true,
    },
    priceAfterDiscount: {
      type: Number,
      trim: true,
    },
    colors: [String],
    imageCover: {
      type: String,
      required: [true, "imageCover required!"],
    },
    images: [String],
    category: {
      type: mongoose.Schema.ObjectId,
      ref: "category",
      required: [true, "category id required!"],
    },
    subcategory: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "subcategory",
      },
    ],
    brand: {
      type: mongoose.Schema.ObjectId,
      ref: "brand",
    },
    ratingsAverage: {
      type: Number,
      min: [1, "must be between 1 to 5"],
      max: [5, "must be between 1 to 5"],
      default: 0,
      trim: true,
    },
    ratingsQuantity: {
      type: Number,
      default: 0,
      trim: true,
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);
productSchema.virtual("reviews", {
  ref: "review",
  foreignField: "product",
  localField: "_id",
});
productSchema.pre(/^find/, function () {
  this.populate({
    path: "category",
    select: "name -_id",
  })
    .populate({
      path: "subcategory",
      select: "name -_id",
    })
    .populate({
      path: "brand",
      select: "name -_id",
    });
});
const setUrl = (doc) => {
  if (doc.imageCover) {
    const url = `${process.env.BASE_URL}/product/${doc.imageCover}`;
    doc.imageCover = url;
  }
  if (doc.images && doc.images.length > 0) {
    doc.images.forEach((img, index) => {
      const url = `${process.env.BASE_URL}/product/${img}`;
      doc.images[index] = url;
    });
  }
};

productSchema.post("init", function (doc) {
  setUrl(doc);
});
productSchema.post("save", function (doc) {
  setUrl(doc);
});
const productModel = mongoose.model("product", productSchema);
module.exports = productModel;
