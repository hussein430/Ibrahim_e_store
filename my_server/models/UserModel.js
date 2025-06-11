const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "User name required!"],
      trim: true,
    },
    slug: {
      type: String,
      lowercase: true,
    },
    email: {
      type: String,
      required: [true, "Email required!"],
      lowercase: true,
      trim: true,
      unique: [true, "Email must be unique"],
    },
    phone: {
      type: String,
      trim: true,
      unique: [true, "Email must be unique"],
    },
    password: {
      type: String,
      required: [true, "Password required!"],
      minLength: [6, "Min length 6 char!"],
    },
    passwordUpdateAt: Date,
    passwordResetCode: String,
    passwordResetDate: Date,
    isPasswordVerify: Boolean,
    role: {
      type: String,
      enum: ["user", "admin", "manger"],
      default: "user",
    },
    userImage: String,
    active: {
      type: Boolean,
      default: true,
    },
    wishlist: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "product",
      },
    ],
    address: [
      {
        id: { type: mongoose.Schema.Types.ObjectId },
        title: String,
        details: String,
        city: String,
        zipCode: String,
        phone: String,
      },
    ],
  },
  { timestamps: true }
);
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); // Hash password only if it's new or modified

  try {
    this.password = await bcrypt.hash(this.password, 12);
    next();
  } catch (err) {
    next(err);
  }
});
const UserModel = mongoose.model("user", userSchema);
module.exports = UserModel;