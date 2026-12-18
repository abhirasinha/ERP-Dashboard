import mongoose from 'mongoose';

const batchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    timing: {
      type: String,
      enum: ['morning', 'evening', 'weekend'],
      default: 'morning',
    },
    startTime: String,
    endTime: String,
    startDate: Date,
    endDate: Date,
    capacity: { type: Number, default: 50 },
    teachers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Faculty' }],
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
    status: { type: String, enum: ['active', 'completed', 'upcoming'], default: 'active' },
  },
  { timestamps: true }
);

export default mongoose.model('Batch', batchSchema);