import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: String,
  marks: Number,
  grade: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

export default mongoose.model('Student', studentSchema);
