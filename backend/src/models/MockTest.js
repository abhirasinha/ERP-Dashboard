import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [String],
  correctOption: Number,
  explanation: String,
  marks: { type: Number, default: 1 },
  negativeMarks: { type: Number, default: 0 },
});

const attemptSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  answers: [{ questionId: mongoose.Schema.Types.ObjectId, selectedOption: Number, correct: Boolean }],
  score: Number,
  total: Number,
  percentage: Number,
  timeTaken: Number,
  attemptedAt: { type: Date, default: Date.now },
});

const mockTestSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
    durationMinutes: { type: Number, required: true },
    totalMarks: Number,
    negativeMarking: { type: Boolean, default: false },
    questions: [questionSchema],
    availableFrom: Date,
    availableTo: Date,
    published: { type: Boolean, default: false },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    attempts: [attemptSchema],
  },
  { timestamps: true }
);

export default mongoose.model('MockTest', mockTestSchema);