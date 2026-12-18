import mongoose from 'mongoose';

const classScheduleSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    batch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty', required: true },
    title: { type: String, required: true },
    topic: String,
    date: { type: Date, required: true },
    startTime: String,
    endTime: String,
    mode: { type: String, enum: ['online', 'offline'], default: 'offline' },
    meetingLink: String,
    instructions: String,
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled', 'rescheduled'],
      default: 'scheduled',
    },
    rescheduleHistory: [
      {
        oldDate: Date,
        newDate: Date,
        reason: String,
        changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        changedAt: Date,
      },
    ],
    attendedStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

export default mongoose.model('ClassSchedule', classScheduleSchema);