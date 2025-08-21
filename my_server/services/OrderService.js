const expressAsyncHandler = require("express-async-handler");
const CartModel = require("../models/CartModel");
const ApiError = require("../utils/ApiError");
const OrderModel = require("../models/OrderModel");
const productModel = require("../models/ProductModel");
const operation = require("./Operation");

require("dotenv").config();
const USE_FAKE_PAYMENTS = process.env.USE_FAKE_PAYMENTS === "true";

// Initialize Stripe only if we're not using fake payments AND a key is present
let stripe = null;
if (!USE_FAKE_PAYMENTS && process.env.STRIPE_SECRET_KEY) {
  // Lazy require so we don't need stripe installed when using fake payments
  stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
}

// @desc create order with payment cash
// @route POST /api/v1/order/:cartId
// @access Protected/User
exports.createCashOrder = expressAsyncHandler(async (req, res, next) => {
  // get cart by id
  const cart = await CartModel.findById(req.params.cartId);

  if (!cart) {
    return next(new ApiError("There is not Cart with this Id", 404));
  }

  // calc price
  let cartPrice =
    cart.totalPriceAfterDiscount != null
      ? cart.totalPriceAfterDiscount
      : cart.totalCartPrice;

  const taxPrice = Number(req.body.taxPrice || 0);
  const shippingPrice = Number(req.body.shippingPrice || 0);
  cartPrice = Number(cartPrice || 0) + taxPrice + shippingPrice;

  const order = await OrderModel.create({
    user: req.user._id,
    cartItems: cart.cartItems,
    totalPrice: cartPrice,
    shippingAddress: req.body.shippingAddress,
  });

  // increment sold + decrement quantity
  if (order && Array.isArray(cart.cartItems) && cart.cartItems.length) {
    const bulkOpt = cart.cartItems.map((item) => ({
      updateOne: {
        filter: { _id: item.product },
        update: { $inc: { quantity: -item.quantity, sold: +item.quantity } },
      },
    }));
    await productModel.bulkWrite(bulkOpt, {});
  }

  // clear cart
  await CartModel.findByIdAndDelete(req.params.cartId);

  res.status(201).json({ status: "success", data: order });
});

// middleware for filter
exports.filterOrderForLoggedUser = expressAsyncHandler(async (req, res, next) => {
  if (req.user.role === "user") req.filterObj = { user: req.user._id };
  next();
});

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
      new ApiError(`There is no such a order with this id:${req.params.id}`, 404)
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
      new ApiError(`There is no such a order with this id:${req.params.id}`, 404)
    );
  }

  order.isDelivered = true;
  order.deliveredAt = Date.now();

  const updatedOrder = await order.save();

  res.status(200).json({ status: "success", data: updatedOrder });
});

// @desc    Get checkout session (Stripe or Fake) and send it as response
// @route   GET /api/v1/orders/checkout-session/:cartId
// @access  Protected/User
exports.checkoutSession = expressAsyncHandler(async (req, res, next) => {
  // Get cart by ID
  const cart = await CartModel.findById(req.params.cartId);
  if (!cart) {
    return next(new ApiError("There is no cart with this ID", 404));
  }

  // Calculate price
  let cartPrice =
    cart.totalPriceAfterDiscount != null
      ? cart.totalPriceAfterDiscount
      : cart.totalCartPrice;

  const taxPrice = Number(req.body.taxPrice || 0);
  const shippingPrice = Number(req.body.shippingPrice || 0);
  cartPrice = Number(cartPrice || 0) + taxPrice + shippingPrice;

  // FAKE payments mode (no Stripe required)
  if (USE_FAKE_PAYMENTS) {
    const fakeSession = {
      id: `cs_test_fake_${Date.now()}`,
      url: `${req.protocol}://${req.get("host")}/api/v1/order`, // pretend success
      amount_total: Math.round(cartPrice * 100),
      currency: "usd",
      payment_status: "paid",
      client_reference_id: String(req.params.cartId),
      mode: "payment",
      livemode: false,
      metadata: {
        shippingAddress: JSON.stringify(req.body.shippingAddress || {}),
      },
      provider: "fake",
      test: true,
    };

    return res
      .status(200)
      .json({ status: "success", data: fakeSession, note: "Fake payment session returned because USE_FAKE_PAYMENTS=true" });
  }

  // Stripe mode: require a configured key
  if (!stripe) {
    return next(
      new ApiError(
        "Payments are disabled. Set USE_FAKE_PAYMENTS=true or provide STRIPE_SECRET_KEY to enable Stripe.",
        500
      )
    );
  }

  // Create Stripe checkout session
  const data = await stripe.checkout.sessions.create({
    // payment_method_types is optional on newer API versions; keep for compatibility
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `Order from ${req.user.name}`,
          },
          unit_amount: Math.round(cartPrice * 100), // cents
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${req.protocol}://${req.get("host")}/api/v1/order`,
    cancel_url: `${req.protocol}://${req.get("host")}/api/v1/cart`,
    customer_email: req.user.email,
    client_reference_id: String(req.params.cartId),
    // Stripe metadata must be simple key/value strings
    metadata: {
      shippingAddress: JSON.stringify(req.body.shippingAddress || {}),
    },
  });

  // Send session to response
  res.status(200).json({ status: "success", data });
});
