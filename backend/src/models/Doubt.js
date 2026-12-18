import mongoose from 'mongoose';

const doubtSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    batch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
    topic: String,
    question: { type: String, required: true },
    attachment: String,
    replies: [
      {
        author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        message: String,
        attachment: String,
        at: { type: Date, default: Date.now },
      },
    ],
    status: { type: String, enum: ['pending', 'answered', 'resolved'], default: 'pending' },
  },
  { timestamps: true }
);

export default mongoose.model('Doubt', doubtSchema);