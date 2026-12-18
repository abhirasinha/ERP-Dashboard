import mongoose from 'mongoose';

const studyMaterialSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    batch: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch' },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
    chapter: String,
    topic: String,
    type: { type: String, enum: ['pdf', 'video', 'ppt', 'notes', 'ebook'], default: 'pdf' },
    fileUrl: { type: String, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    publishAt: { type: Date, default: Date.now },
    visibility: { type: String, enum: ['public', 'batch'], default: 'batch' },
  },
  { timestamps: true }
);

export default mongoose.model('StudyMaterial', studyMaterialSchema);