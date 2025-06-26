const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/ApiError");
const ApiFeatures = require("../utils/ApiFeatures");

exports.deleteById = (model) => {
  return asyncHandler(async (req, res, next) => {
    const data = await model.findByIdAndDelete(req.params.id);
    if (!data) {
      return next(new ApiError(404, `${model.modelName} not found!`));
    }
    res
      .status(204)
      .json({ message: `${model.modelName} deleted successfully!` });
  });
};

exports.updateById = (model) => {
  return asyncHandler(async (req, res, next) => {
    const data = await model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!data) {
      return next(new ApiError(404, `${model.modelName} not found!`));
    }
    res.status(200).json({ status: "success", data });
  });
};

exports.createData = (model) => {
  return asyncHandler(async (req, res) => {
    const data = await model.create(req.body);
    res.status(200).json({ status: "success", data });
  });
};
exports.getById = (model, populateOpt) => {
  return asyncHandler(async (req, res, next) => {
    let query = model.findById(req.params.id);
    if (populateOpt) {
      query = query.populate(populateOpt);
    }
    const data = await query;
    if (!data) {
      return next(new ApiError(404, `${model.modelName} not found!`));
    }
    res.status(200).json({ status: "success", data });
  });
};
exports.getAllData = (model) => {
  return asyncHandler(async (req, res) => {
    let filter = {};
    if (req.filterObj) {
      filter = req.filterObj;
    }
    const docCount = await model.countDocuments();
    const apiFeatures = new ApiFeatures(model.find(filter), req.query)
      .filter()
      .sort()
      .pagination(docCount)
      .fieldsSelect()
      .search();
    const { mongooQuery, pageResults } = apiFeatures;
    const data = await mongooQuery;
    res
      .status(200)
      .json({ status: "success", length: data.length, pageResults, data });
  });
};
