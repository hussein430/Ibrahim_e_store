const multer = require("multer");
const ApiError = require("../utils/ApiError");

//diskStorage
// const multerStorage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/category/");
//   },
//   filename: function (req, file, cb) {
//     fileEx = file.mimetype.split("/")[1];
//     cb(null, `category-${uuidv4()}-${Date.now()}.${fileEx}`);
//   },
// });

//memory storaeg
exports.uploadOneImage = (fileName) => {
  const multerStorage = multer.memoryStorage();

  const imageFileFilter = function (req, file, cb) {
    if (file.mimetype.startsWith("image")) {
      cb(null, true);
    } else {
      cb(new ApiError(415, "only Image alowwed !"), false);
    }
  };
  const upload = multer({
    storage: multerStorage,
    fileFilter: imageFileFilter,
  });
  return upload.single(fileName);
};

exports.uploadImages = (fileds) => {
  const multerStorage = multer.memoryStorage();

  const imageFileFilter = function (req, file, cb) {
    if (file.mimetype.startsWith("image")) {
      cb(null, true);
    } else {
      cb(new ApiError(415, "only Image alowwed !"), false);
    }
  };
  const upload = multer({
    storage: multerStorage,
    fileFilter: imageFileFilter,
  });
  return upload.fields(fileds);
};
