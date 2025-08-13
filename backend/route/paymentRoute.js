const express = require("express");
const { processPayment, sendRazorpayKey } = require("../controller/paymentController");
const { isAuthentictedUser } = require("../middleWare/auth");
const router = express.Router();

// Create Razorpay order (replaces Stripe's /payment/process)
router.route("/payment/create-order").post(isAuthentictedUser, processPayment);

// Send Razorpay public key to frontend
router.route("/razorpaykey").get(sendRazorpayKey);

module.exports = router;
