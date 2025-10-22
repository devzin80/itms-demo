import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, index: true },
  department: String,
  role: { type: String, default: 'Employee' },
  azureAdId: String,
  phone: String
}, { timestamps: true });
export default mongoose.models.User || mongoose.model('User', UserSchema);
