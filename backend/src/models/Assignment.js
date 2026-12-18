import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fileUrl: String,
    submittedAt: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['submitted', 'evaluated', 'late', 'resubmission'],
      default: 'submitted',
    },
    marks: Number,
    feedback: String,
    evaluatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    evaluatedAt: Date,
  },
  { timestamps: true }
);

const assignmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    batch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
    topic: String,
    totalMarks: { type: Number, default: 100 },
    deadline: { type: Date, required: true },
    attachment: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    submissions: [submissionSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Assignment', assignmentSchema);