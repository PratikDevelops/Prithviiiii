import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  marks: { type: Number, required: true }
});

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subjects: { type: [subjectSchema], required: true },
  totalMarks: { type: Number, required: true },
  percentage: { type: String, required: true }, // stored as string since you use toFixed(2)
  grade: { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
