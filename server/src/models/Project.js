import mongoose from 'mongoose';
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  tagline: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: { type: String, required: true, enum: ['Full-Stack', 'AI & ML', 'Backend Systems', 'Mobile'] },
  techStack: { type: [String], required: true, validate: v => v.length > 0 },
  metrics: [String], githubUrl: { type: String, required: true }, liveUrl: String,
  imageUrl: { type: String, required: true }, featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 }
}, { timestamps: true });
projectSchema.index({ category: 1, featured: -1, order: 1 });
export default mongoose.model('Project', projectSchema);
