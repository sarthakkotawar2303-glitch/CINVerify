import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
  cin: { type: String, required: true, unique: true, index: true },
  breakdown: { type: mongoose.Schema.Types.Mixed, required: true },
  company: { type: mongoose.Schema.Types.Mixed, required: true },
  source: { type: String, required: true },
  fetchedAt: { type: Date, required: true },
}, { timestamps: true });

export default mongoose.models.Company || mongoose.model('Company', companySchema);
