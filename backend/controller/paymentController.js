const Razorpay = require("razorpay");
const asyncWrapper = require("../middleWare/asyncWrapper");

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.REACT_APP_RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ================================
// 🔁 Replace Stripe Payment Logic
// ================================

// Process the payment (create Razorpay order)
exports.processPayment = asyncWrapper(async (req, res, next) => {
  const { amount } = req.body;

  const options = {
    amount: amount * 100, // Convert to paise (smallest currency unit)
    currency: "INR",
    receipt: `receipt_order_${Math.random().toString(36).substring(2, 15)}`,
    notes: {
      company: "Ecommerce",
    },
  };

  const order = await razorpay.orders.create(options);

  res.status(200).json({
    success: true,
    order, // contains order.id, amount, currency, etc.
  });
});

// ================================
// 🔁 Replace Stripe API Key Sender
// ================================

// Send Razorpay key to frontend
exports.sendRazorpayKey = asyncWrapper(async (req, res, next) => {
  res.status(200).json({ razorpayKey: process.env.RAZORPAY_KEY_ID });
});
