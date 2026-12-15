import mongoose from 'mongoose';
const messageSchema = new mongoose.Schema({
  senderName: { type: String, required: true, trim: true, maxlength: 100 },
  senderEmail: { type: String, required: true, lowercase: true, trim: true },
  inquiryType: { type: String, enum: ['Hiring / Job Opportunity', 'Freelance Project', 'Collaboration', 'General'], required: true },
  message: { type: String, required: true, maxlength: 5000 },
  isRead: { type: Boolean, default: false }
}, { timestamps: { createdAt: true, updatedAt: false } });
export default mongoose.model('Message', messageSchema);
