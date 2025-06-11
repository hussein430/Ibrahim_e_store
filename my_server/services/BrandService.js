const brandModel = require("../models/BrandModel");
const operation = require("./Operation");
const { uploadOneImage } = require("../meddilewears/uploadImageMeddilewears");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler");
const { v4: uuidv4 } = require("uuid");

exports.imageResize = asyncHandler(async function (req, res, next) {
  if (req.file) {
    const fileName = `brand-${uuidv4()}-${Date.now()}.jpeg`;
    await sharp(req.file.buffer)
      .resize(600, 600, {
        fit: "cover",
        position: "attention", // يقوم بالتركيز على العنصر الأهم
      })
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`uploads/brand/${fileName}`);
    req.body.image = `${fileName}`;
  }
  next();
});
exports.uploadBrandImage = uploadOneImage("image");
//@desc get all brand
//@route get /api/v1/brand
//@access private admin + manger
exports.getBrand = operation.getAllData(brandModel);
//@desc get brand by Id
//@route get /api/v1/brand/:id
//@access public
exports.getBrandById = operation.getById(brandModel);
//@desc create new brand
//@route post /api/v1/brand
//@access public
exports.createBrand = operation.createData(brandModel);
//@desc update brand bu Id
//@route put /api/v1/brand/:id
//@access private admin + manger
exports.updateBrand = operation.updateById(brandModel);
//@desc update brand bu Id
//@route delete /api/v1/brand/:id
//@access private admin
exports.deleteBrand = operation.deleteById(brandModel);