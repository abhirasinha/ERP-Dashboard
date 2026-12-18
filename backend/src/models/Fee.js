import mongoose from 'mongoose';

const feeSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    enrolment: { type: mongoose.Schema.Types.ObjectId, ref: 'Enrolment', required: true },
    invoiceNumber: { type: String, required: true, unique: true },
    amount: { type: Number, required: true },
    paidAmount: { type: Number, default: 0 },
    dueDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['initiated', 'pending', 'successful', 'failed', 'cancelled', 'refunded'],
      default: 'pending',
    },
    paymentMethod: String,
    razorpayOrderId: String,
    razorpayPaymentId: String,
    transactionDate: Date,
    receiptUrl: String,
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model('Fee', feeSchema);