const mongoose = require("mongoose");

const brandSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Brand name is required!"],
      unique: [true, "Brand name must be unique!"],
      maxlength: [30, "Brand name is too long!"],
      minlength: [2, "Brand name is too short!"],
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

brandSchema.post("init", function (doc) {
  setUrl(doc);
});
brandSchema.post("save", function (doc) {
  setUrl(doc);
});
const brandModel = mongoose.model("brand", brandSchema);

module.exports = brandModel;
