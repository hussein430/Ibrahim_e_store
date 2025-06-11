const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category required!"],
      unique: [true, "Category must be unique!"],
      maxlength: [30, "Too long name"],
      minlength: [3, "Too short name"],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    image: String,
  },
  { timestamps: true }
);
const setUrl = (doc) => {
  if (doc.image) {
    const url = `${process.env.BASE_URL}/category/${doc.image}`;
    doc.image = url;
  }
};

categorySchema.post("init", function (doc) {
  setUrl(doc);
});
categorySchema.post("save", function (doc) {
  setUrl(doc);
});
const categoryModel = mongoose.model("category", categorySchema);

module.exports = categoryModel;
