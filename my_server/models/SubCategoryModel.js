const mongoose = require("mongoose");

const subCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: [true, "subcategory must be unique!"],
      maxlength: [30, "Too long name"],
      minlength: [2, "Too short name"],
      required: [true, "subcategory required!"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    category: {
      type: mongoose.Schema.ObjectId,
      ref: "category",
      required: [true, "category id required!"],
    },
  },
  { timestamps: true }
);

const subCategoryModel = mongoose.model("subcategory", subCategorySchema);

module.exports = subCategoryModel;
