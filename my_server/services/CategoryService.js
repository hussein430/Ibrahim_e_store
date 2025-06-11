const categoryModel = require("../models/CategoryModel");
const operation = require("./Operation");
const { uploadOneImage } = require("../meddilewears/uploadImageMeddilewears");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler");
const { v4: uuidv4 } = require("uuid");

exports.imageResize = asyncHandler(async function (req, res, next) {
  if (req.file) {
    const fileName = `category-${uuidv4()}-${Date.now()}.jpeg`;
    await sharp(req.file.buffer)
      .resize(600, 600, {
        fit: "cover",
        position: "attention", // يقوم بالتركيز على العنصر الأهم
      })
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`uploads/category/${fileName}`);
    req.body.image = `${fileName}`;
  }

  next();
});

exports.uploadCategoryImage = uploadOneImage("image");
//@desc get all cateoryg
//@route get /api/v1/cateoryg
//@access public
exports.getCategory = operation.getAllData(categoryModel);
//@desc get cateoryg by Id
//@route get /api/v1/cateoryg/:id
//@access public
exports.getCategoryById = operation.getById(categoryModel);
//@desc create new category
//@route post /api/v1/cateoryg
//@access private admin+manger
exports.createCategory = operation.createData(categoryModel);
//@desc update category by id
//@route put /api/v1/cateoryg/:id
//@access private admin+manger
exports.updateCategory = operation.updateById(categoryModel);
//@desc delete category by id
//@route delete /api/v1/cateoryg/:id
//@access private admin
exports.deleteCategory = operation.deleteById(categoryModel);
