import mongoose from 'mongoose';

const leaveSchema = new mongoose.Schema(
  {
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty', required: true },
    type: { type: String, enum: ['full-day', 'half-day'], required: true },
    half: { type: String, enum: ['first', 'second'] },
    date: { type: Date, required: true },
    reason: { type: String, required: true },
    documentUrl: String,
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reviewedAt: Date,
    reviewComment: String,
  },
  { timestamps: true }
);

export default mongoose.model('Leave', leaveSchema);