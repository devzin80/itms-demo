import mongoose from 'mongoose';
const AssetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: 'Uncategorized' },
  model: String,
  serialNumber: { type: String, index: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  location: String,
  status: { type: String, enum: ['In Use','In Stock','Under Repair','Disposed'], default: 'In Stock' },
  purchaseDate: Date,
  warrantyEnd: Date,
  cost: Number,
  tags: [String],
  qrCode: { type: String, unique: true, sparse: true },
  image: String,
  history: [{ action: String, by: String, when: Date, note: String }],
  lastSynced: Date
}, { timestamps: true });
export default mongoose.models.Asset || mongoose.model('Asset', AssetSchema);
