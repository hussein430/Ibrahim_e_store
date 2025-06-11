const dotenv = require("dotenv");
dotenv.config({ path: "config.env" });

const path = require("path");
const express = require("express");
const morgan = require("morgan");
const database = require("./config/database");
const ApiError = require("./utils/ApiError");
const errorMeddlewear = require("./meddilewears/errorMeddlewear");
//Routers
const CategoryRoute = require("./routes/CategoryRoute");
const SubCategoryRoute = require("./routes/SubCategoryRoute");
const BrandRoute = require("./routes/BrandRoute");
const ProductRoute = require("./routes/ProductRoute");
const UserRoute = require("./routes/UserRoute");
const AuthRoute = require("./routes/AuthRoute");
const ReviewRoute = require("./routes/ReviewRoute");
const WishlistRoute = require("./routes/WishlistRoute");
const AddressRoute = require("./routes/AddressRoute");
const CouponRoute = require("./routes/CouponRoute");
const CartRoute = require("./routes/CartRoute");
const orderRoute = require("./routes/OrderRoute");
const PORT = process.env.PORT || 5000;
var compression = require("compression");

const app = express();
const cors = require("cors");
app.use(cors());
app.options("*", cors());
app.use(compression());

app.use(express.json({ limit: "20kb" }));
// database connection
database();
// API
app.use(express.static(path.join(__dirname, "uploads")));
app.use("/api/v1/category", CategoryRoute);
app.use("/api/v1/subcategory", SubCategoryRoute);
app.use("/api/v1/brand", BrandRoute);
app.use("/api/v1/product", ProductRoute);
app.use("/api/v1/user", UserRoute);
app.use("/api/v1/auth", AuthRoute);
app.use("/api/v1/review", ReviewRoute);
app.use("/api/v1/wishlist", WishlistRoute);
app.use("/api/v1/address", AddressRoute);
app.use("/api/v1/coupon", CouponRoute);
app.use("/api/v1/cart", CartRoute);
app.use("/api/v1/order", orderRoute);

//not found pages handeling
app.all("*", (req, res, next) => {
  next(
    new ApiError(404, `there's not page found in this url :${req.originalUrl}`)
  );
});
//global error handiling
app.use(errorMeddlewear);

app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV == "development") {
  app.use(morgan("dev"));
}

//start server
const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
//unhandledRejection
process.on("unhandledRejection", (err) => {
  console.log(`unhandledRejection : ${err}`);

  server.close(() => {
    console.log("server shouting down ...");

    process.exit(1);
  });
});
