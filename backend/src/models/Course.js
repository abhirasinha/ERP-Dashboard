import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['SSC', 'Defence', 'Law Entrance', 'Teaching and Research', 'Other'],
      required: true,
    },
    code: { type: String, required: true, unique: true },
    description: { type: String },
    durationMonths: { type: Number, required: true },
    admissionFee: { type: Number, default: 0 },
    monthlyFee: { type: Number, default: 0 },
    totalFee: { type: Number, default: 0 },
    syllabus: { type: String },
    status: { type: String, enum: ['active', 'archived'], default: 'active' },
    subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Subject' }],
  },
  { timestamps: true }
);

export default mongoose.model('Course', courseSchema);