const subCategoryModel = require("../models/SubCategoryModel");
const operation = require("./Operation");
//if user does not enter category id in body put in link with params
exports.setCategoryID = (req, res, next) => {
  if (!req.body.category) {
    req.body.category = req.params.categoryId;
  }
  next();
};
//for get all subcategory base on category id 
exports.createSubcategoryFilter = (req, res, next) => {
  let filterObject = {};

  if (req.params.categoryId) {
    filterObject = { category: req.params.categoryId };
  }
  req.filterObj = filterObject;
  next();
};
exports.createSubCategory = operation.createData(subCategoryModel);
exports.updateSubCayegory = operation.updateById(subCategoryModel);
exports.getSubCategory = operation.getAllData(subCategoryModel);
exports.getSubCategoryById = operation.getById(subCategoryModel);
exports.deleteSubCategory = operation.deleteById(subCategoryModel);
