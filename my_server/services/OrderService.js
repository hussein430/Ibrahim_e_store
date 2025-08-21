const expressAsyncHandler = require("express-async-handler");
const CartModel = require("../models/CartModel");
const ApiError = require("../utils/ApiError");
const OrderModel = require("../models/OrderModel");
const productModel = require("../models/ProductModel");
const operation = require("./Operation");
require("dotenv").config();
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
//@desc create order with payment cash
//@route post /api/v1/order/:cartId
//@access protect/user

exports.createCashOrder = expressAsyncHandler(async (req, res, next) => {
  //get cart by id
  const cart = await CartModel.findById(req.params.cartId);

  if (!cart) {
    return next(new ApiError("There is not Cart with this Id", 404));
  }
  //calc price
  cartPrice = cart.totalPriceAfterDiscount
    ? cart.totalPriceAfterDiscount
    : cart.totalCartPrice;

  cartPrice = cartPrice + req.body.taxPrice + req.body.shippingPrice;
  const order = await OrderModel.create({
    user: req.user._id,
    cartItems: cart.cartItems,
    totalPrice: cartPrice,
    shippingAddress: req.body.shippingAddress,
  });
  //incerment sold + quantity
  if (order) {
    const bulkOpt = cart.cartItems.map((item) => ({
      updateOne: {
        filter: { _id: item.product },
        update: { $inc: { quantity: -item.quantity, sold: +item.quantity } },
      },
    }));
    await productModel.bulkWrite(bulkOpt, {});
  }
  //clear cart
  await CartModel.findByIdAndDelete(req.params.cartId);

  res.status(201).json({ status: "success", data: order });
});

//middlewear for filter
exports.filterOrderForLoggedUser = expressAsyncHandler(
  async (req, res, next) => {
    if (req.user.role === "user") req.filterObj = { user: req.user._id };
    next();
  }
);
// @desc    Get all orders
// @route   POST /api/v1/order
// @access  Protected/User-Admin-Manager
exports.getOrder = operation.getAllData(OrderModel);

// @desc    Get user all orders
// @route   POST /api/v1/order/:id
// @access  Protected/User-Admin-Manager
exports.getSpeceficOrder = operation.getById(OrderModel);

// @desc    Update order paid status to paid
// @route   PUT /api/v1/orders/:id/pay
// @access  Protected/Admin-Manager
exports.updateOrderToPaid = expressAsyncHandler(async (req, res, next) => {
  const order = await OrderModel.findById(req.params.id);
  if (!order) {
    return next(
      new ApiError(
        `There is no such a order with this id:${req.params.id}`,
        404
      )
    );
  }

  // update order to paid
  order.isPaid = true;
  order.paidAt = Date.now();

  const updatedOrder = await order.save();

  res.status(200).json({ status: "success", data: updatedOrder });
});

// @desc    Update order delivered status
// @route   PUT /api/v1/orders/:id/deliver
// @access  Protected/Admin-Manager
exports.updateOrderToDelivered = expressAsyncHandler(async (req, res, next) => {
  const order = await OrderModel.findById(req.params.id);
  if (!order) {
    return next(
      new ApiError(
        `There is no such a order with this id:${req.params.id}`,
        404
      )
    );
  }

  // update order to paid
  order.isDelivered = true;
  order.deliveredAt = Date.now();

  const updatedOrder = await order.save();

  res.status(200).json({ status: "success", data: updatedOrder });
});
// @desc    Get checkout session from Stripe and send it as response
// @route   GET /api/v1/orders/checkout-session/cartId
// @access  Protected/User
exports.checkoutSession = expressAsyncHandler(async (req, res, next) => {
  // Get cart by ID
  const cart = await CartModel.findById(req.params.cartId);

  if (!cart) {
    return next(new ApiError("There is no cart with this ID", 404));
  }

  // Calculate price
  let cartPrice = cart.totalPriceAfterDiscount
    ? cart.totalPriceAfterDiscount
    : cart.totalCartPrice;

  // Create Stripe checkout session
  const data = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "USD",
          product_data: {
            name: `Order from ${req.user.name}`,
          },
          unit_amount: cartPrice * 100, // Convert to cents
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${req.protocol}://${req.get("host")}/ap1/v1/order`,
    cancel_url: `${req.protocol}://${req.get("host")}/api/v1/cart`,
    customer_email: req.user.email,
    client_reference_id: req.params.cartId,
    metadata: req.body.shippingAddress,
  });

  // Send session to response
  res.status(200).json({ status: "success", data });
});
