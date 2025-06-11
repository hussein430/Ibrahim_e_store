const expressAsyncHandler = require("express-async-handler");
const UserModel = require("../models/UserModel");
var jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");

//@desc sing up new user
//@route post /api/v1/auth/signup
//@access public

exports.signUp = expressAsyncHandler(async (req, res, next) => {
  const user = await UserModel.create({
    name: req.body.name,
    password: req.body.password,
    email: req.body.email,
  });

  if (!user) {
    return next(new ApiError(409, "Can not Create User"));
  }
  const token = jwt.sign({ userID: user._id }, process.env.SECRET_AUTH_KEY, {
    expiresIn: "90d",
  });
  res.status(201).json({ status: "success", data: user, token });
});
//@desc sing in user
//@route post /api/v1/auth/signin
//@access public
exports.signIn = expressAsyncHandler(async (req, res, next) => {
  const user = await UserModel.findOne({ email: req.body.email });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return next(new ApiError(401, "Can not find User or password Invalid"));
  }
  const token = jwt.sign({ userID: user._id }, process.env.SECRET_AUTH_KEY, {
    expiresIn: "90d",
  });

  res.status(200).json({ status: "success", data: user, token });
});

exports.protect = expressAsyncHandler(async (req, res, next) => {
  //1- get and check if token exsist
  let token;
  if (req.headers.authorization) {
    token = req.headers.authorization.split(" ")[1];
  }
  if (!token) {
    return next(
      new ApiError(401, "You are Not login please login to access this route")
    );
  }
  //2- check if token verify
  const decoded = jwt.verify(token, process.env.SECRET_AUTH_KEY);
  //3- check if user exsist
  const user = await UserModel.findById(decoded.userID);
  if (!user) {
    return next(new ApiError(404, "User does not exsist"));
  }
  //4- check if user changed password
  if (user.passwordUpdateAt) {
    const passwordUpdateAt = parseInt(user.passwordUpdateAt.getTime() / 1000);

    if (passwordUpdateAt > decoded.iat) {
      return next(
        new ApiError(
          401,
          "User recently changed his password please login again"
        )
      );
    }
  }
  req.user = user;
  next();
});

exports.managePermission = (...roles) => {
  return expressAsyncHandler(async (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(403, "You are not allowed to access this page!")
      );
    }
    next();
  });
};

exports.forgotPassword = expressAsyncHandler(async (req, res, next) => {
  //1- get user  email
  const user = await UserModel.findOne({ email: req.body.email });
  if (!user) {
    return next(new ApiError(404, "There is`t user with that email!"));
  }
  //2- generate 6 random digits and hash it to send it to user and DB
  const randomNumber = Math.floor(100000 + Math.random() * 900000).toString();
  // Hash the number using SHA-256
  user.passwordResetCode = crypto
    .createHash("sha256")
    .update(randomNumber)
    .digest("hex");
  user.passwordResetDate = new Date(Date.now() + 10 * 60 * 1000);
  user.isPasswordVerify = false;
  await user.save();

  //3- send email
  const massage = `
Hi ${user.name}
Verification Code: ${randomNumber}
This code is valid for 10 minutes. If you did not request this, please ignore this email.
Need help? Contact our support team at ibrahem199572@gmail.com
Best regards,  
E-Shop Team`;

  try {
    await sendEmail({
      email: user.email,
      subject: "Verify Your Email",
      massage,
    });
    res.status(200).json({ status: "success" });
  } catch (error) {
    user.passwordResetCode = undefined;
    user.passwordResetDate = undefined;
    user.isPasswordVerify = undefined;
    return next(new ApiError(500, "there is problem with sending email!"));
  }
});

exports.verifyPasswordCode = expressAsyncHandler(async (req, res, next) => {
  // 1- get sended code as hash code to compere with DB
  const code = crypto
    .createHash("sha256")
    .update(req.body.passwordResetCode)
    .digest("hex");
  //2- check if user exsisit based on code
  const user = await UserModel.findOne({
    passwordResetCode: code,
    passwordResetDate: { $gt: Date.now() },
  });

  if (!user) {
    return next(new ApiError(404, "Invalid code!"));
  }
  //3- make isPasswordVerify true to use it
  user.isPasswordVerify = true;
  await user.save();
  res.status(201).json({ status: "success" });
});

exports.resetPassword = expressAsyncHandler(async (req, res, next) => {
  const user = await UserModel.findOne({ email: req.body.email });

  if (!user) {
    return next(new ApiError(404, "User not found!"));
  }

  if (!user.isPasswordVerify) {
    return next(
      new ApiError(
        403,
        "please verify your reset code email before trying to reset password!"
      )
    );
  }
  user.password = req.body.newPassword;
  user.passwordResetCode = undefined;
  user.passwordResetDate = undefined;
  user.isPasswordVerify = undefined;
  await user.save();
  const token = jwt.sign({ userID: user._id }, process.env.SECRET_AUTH_KEY, {
    expiresIn: "90d",
  });
  res.status(201).json({ status: "success", token });
});
