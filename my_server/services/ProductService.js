const asyncHandler = require("express-async-handler");
const productModel = require("../models/ProductModel");
const operation = require("./Operation");
const sharp = require("sharp");
const { v4: uuidv4 } = require("uuid");
const { uploadImages } = require("../meddilewears/uploadImageMeddilewears");

exports.imageResize = asyncHandler(async (req, res, next) => {
  const fileName = `product-${uuidv4()}-${Date.now()}-cover.jpeg`;
  if (req.files.imageCover) {
    await sharp(req.files.imageCover[0].buffer)
      .resize(600, 600, {
        fit: "cover",
        position: "attention", // يقوم بالتركيز على العنصر الأهم
      })
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`uploads/product/${fileName}`);
    req.body.imageCover = `${fileName}`;
  }

  if (req.files.images) {
    req.body.images = [];
    await Promise.all(
      req.files.images.map(async (img, index) => {
        const fileName = `product-${uuidv4()}-${Date.now()}-${index + 1}.jpeg`;
        await sharp(img.buffer)
          .resize(600, 600, {
            fit: "cover",
            position: "attention", // يقوم بالتركيز على العنصر الأهم
          })
          .toFormat("jpeg")
          .jpeg({ quality: 90 })
          .toFile(`uploads/product/${fileName}`);
        req.body.images[index] = `${fileName}`;
      })
    );
  }
  next();
});
exports.uploadImages = uploadImages([
  { name: "imageCover", maxCount: 1 },
  { name: "images", maxCount: 5 },
]);

//@desc get all product
//@route get /api/v1/product
//@access public
exports.getProduct = operation.getAllData(productModel);
//@desc get product by Id
//@route get /api/v1/product/:id
//@access public
exports.createProduct = operation.createData(productModel);
//@desc create new product
//@route post /api/v1/product
//@access private admin+manger
exports.getProductById = operation.getById(productModel, "reviews");
//@desc update product by id
//@route put /api/v1/product/:id
//@access private admin+manger
exports.updateProduct = operation.updateById(productModel);
//@desc delete product by id
//@route delete /api/v1/product/:id
//@access private admin
exports.deleteProduct = operation.deleteById(productModel);
