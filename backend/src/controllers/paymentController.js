import crypto from 'crypto';
import Razorpay from 'razorpay';
import Fee from '../models/Fee.js';
import Enrolment from '../models/Enrolment.js';
import { generateInvoiceNumber } from '../utils/generateId.js';

const hasRazorpayConfig = Boolean(
  process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
);
const razorpay = hasRazorpayConfig
  ? new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    })
  : null;

export const createOrder = async (req, res, next) => {
  try {
    if (!razorpay) {
      return res.status(503).json({ message: 'Razorpay is not configured' });
    }
    const { amount, enrolmentId, notes } = req.body;
    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
      notes,
    });

    const fee = await Fee.create({
      student: req.body.student,
      enrolment: enrolmentId,
      invoiceNumber: generateInvoiceNumber(),
      amount,
      dueDate: new Date(),
      status: 'initiated',
      razorpayOrderId: order.id,
    });

    res.json({ order, feeId: fee._id });
  } catch (err) {
    next(err);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, feeId } = req.body;
    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expected !== razorpay_signature) {
      return res.status(400).json({ message: 'Invalid signature' });
    }

    const fee = await Fee.findByIdAndUpdate(
      feeId,
      {
        status: 'successful',
        razorpayPaymentId: razorpay_payment_id,
        paidAmount: req.body.amount,
        transactionDate: new Date(),
      },
      { new: true }
    );

    if (fee?.enrolment) {
      await Enrolment.findByIdAndUpdate(fee.enrolment, { feeStatus: 'paid' });
    }

    res.json({ message: 'Payment verified', fee });
  } catch (err) {
    next(err);
  }
};