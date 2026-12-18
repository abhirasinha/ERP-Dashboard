import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    studentId: { type: String, required: true, unique: true },
    dateOfBirth: { type: Date },
    gender: { type: String, enum: ['male', 'female', 'other'] },
    address: { type: String },
    guardianName: { type: String },
    guardianPhone: { type: String },
    documents: [{ name: String, url: String, uploadedAt: Date }],
    enrolments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Enrolment' }],
    admissionDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('Student', studentSchema);