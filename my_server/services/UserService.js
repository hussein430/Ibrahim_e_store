const UserModel = require("../models/UserModel");
const operation = require("./Operation");
const { uploadOneImage } = require("../meddilewears/uploadImageMeddilewears");
const sharp = require("sharp");
const asyncHandler = require("express-async-handler");
const { v4: uuidv4 } = require("uuid");
const ApiError = require("../utils/ApiError");
const bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");

exports.imageResize = asyncHandler(async function (req, res, next) {
  if (req.file) {
    const fileName = `user-${uuidv4()}-${Date.now()}.jpeg`;
    await sharp(req.file.buffer)
      .resize(600, 600, {
        fit: "cover",
        position: "attention", // يقوم بالتركيز على العنصر الأهم
      })
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`uploads/user/${fileName}`);
    req.body.image = `${fileName}`;
  }
  next();
});

exports.uploadUserImage = uploadOneImage("userImage");
exports.getUser = operation.getAllData(UserModel);
exports.getUserById = operation.getById(UserModel);
exports.createUser = operation.createData(UserModel);

exports.updateUser = asyncHandler(async (req, res, next) => {
  const data = await UserModel.findByIdAndUpdate(
    req.params.id,
    {
      name: req.body.name,
      slug: req.body.slug,
      phone: req.body.phone,
      email: req.body.email,
      active: req.body.active,
      role: req.body.role,
      userImage: req.body.userImage,
    },
    {
      new: true,
    }
  );
  if (!data) {
    return next(new ApiError(404, `${UserModel.modelName} not found!`));
  }
  res.status(203).json({ status: "success", data });
});
exports.updateUserPassword = asyncHandler(async (req, res, next) => {
  const data = await UserModel.findByIdAndUpdate(
    req.params.id,
    {
      password: await bcrypt.hash(req.body.password, 12),
      passwordUpdateAt: Date.now(),
    },
    {
      new: true,
    }
  );
  if (!data) {
    return next(new ApiError(404, `${UserModel.modelName} not found!`));
  }
  res.status(200).json({ status: "success", data });
});
exports.deleteUser = operation.deleteById(UserModel);

exports.getMyData = asyncHandler(async (req, res, next) => {
  req.params.id = req.user._id;
  next();
});

exports.updateMyPassword = asyncHandler(async (req, res, next) => {
  const data = await UserModel.findByIdAndUpdate(
    req.user._id,
    {
      password: await bcrypt.hash(req.body.password, 12),
      passwordUpdateAt: Date.now(),
    },
    {
      new: true,
    }
  );
  if (!data) {
    return next(new ApiError(404, `${UserModel.modelName} not found!`));
  }

  const token = await jwt.sign(
    { userID: req.user._id },
    process.env.SECRET_AUTH_KEY,
    {
      expiresIn: "90d",
    }
  );
  res.status(200).json({ status: "success", data: data, token });
});

exports.updateMyData = asyncHandler(async (req, res, next) => {
  const data = await UserModel.findByIdAndUpdate(
    req.user._id,
    {
      name: req.body.name,
      phone: req.body.phone,
      email: req.body.email,
      userImage: req.body.userImage,
    },
    {
      new: true,
    }
  );
  if (!data) {
    return next(new ApiError(404, `${UserModel.modelName} not found!`));
  }
  res.status(203).json({ status: "success", data });
});

exports.deleteMyAccount = asyncHandler(async (req, res, next) => {
  await UserModel.findByIdAndUpdate(req.user._id, { active: false });

  res.status(200).json({ status: "success" });
});
