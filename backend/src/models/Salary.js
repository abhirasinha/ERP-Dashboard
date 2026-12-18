import mongoose from 'mongoose';

const salarySchema = new mongoose.Schema(
  {
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty', required: true },
    month: { type: Number, required: true },
    year: { type: Number, required: true },
    basic: { type: Number, required: true },
    allowances: { type: Number, default: 0 },
    deductions: { type: Number, default: 0 },
    net: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'paid'], default: 'pending' },
    paidAt: Date,
    slipUrl: String,
    notes: String,
  },
  { timestamps: true }
);

salarySchema.index({ teacher: 1, month: 1, year: 1 }, { unique: true });

export default mongoose.model('Salary', salarySchema);