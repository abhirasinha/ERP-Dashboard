import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  completedAt: Date,
  completedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
});

const chapterSchema = new mongoose.Schema({
  title: { type: String, required: true },
  topics: [topicSchema],
});

const subjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    chapters: [chapterSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Subject', subjectSchema);