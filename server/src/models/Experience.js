import mongoose from 'mongoose';
const experienceSchema = new mongoose.Schema({
  role: { type: String, required: true }, organization: { type: String, required: true },
  type: { type: String, enum: ['Work', 'Education', 'Certification'], required: true },
  duration: { type: String, required: true }, location: { type: String, required: true },
  highlights: { type: [String], required: true }
}, { timestamps: true });
export default mongoose.model('Experience', experienceSchema);
