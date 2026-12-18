import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['student', 'faculty'], default: 'student' },
    date: { type: Date, required: true },
    checkIn: {
      time: Date,
      lat: Number,
      lng: Number,
      valid: Boolean,
      withinGeofence: Boolean,
      distance: Number,
      accuracy: Number,
      checkedAt: Date,
    },
    checkOut: {
      time: Date,
      lat: Number,
      lng: Number,
      valid: Boolean,
      withinGeofence: Boolean,
      distance: Number,
      accuracy: Number,
      checkedAt: Date,
    },
    status: { type: String, enum: ['present', 'absent', 'late', 'half-day'], default: 'present' },
    durationMinutes: Number,
    remarks: String,
    correctedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    correctionReason: String,
  },
  { timestamps: true }
);

attendanceSchema.index({ user: 1, date: 1 }, { unique: true });

export default mongoose.model('Attendance', attendanceSchema);