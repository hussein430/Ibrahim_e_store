const ApiError = require("../utils/ApiError");

const errorMeddlewear = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";
  if (process.env.NODE_ENV == "development") {
    errorMeddlewearForDev(err, res);
  } else {
    if (err.name === "JsonWebTokenError") {
      err = new ApiError(401, "Invalid token please login again");
    }
    if (err.name === "TokenExpiredError") {
      err = new ApiError(401, "Expired token please login again");
    }
    errorMeddlewearForProd(err, res);
  }
};

const errorMeddlewearForDev = (err, res) => {
  return res.status(400).json({
    error: err,
    message: err.message,
    status: err.status,
    stack: err.stack,
  });
};
const errorMeddlewearForProd = (err, res) => {
  return res.status(400).json({
    message: err.message,
    status: err.status,
  });
};
module.exports = errorMeddlewear;
