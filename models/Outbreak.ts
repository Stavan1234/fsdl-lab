import mongoose, { Schema, Document } from 'mongoose';

export interface IOutbreak extends Document {
  areaName: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  lastUpdated: Date;
  cases: number;
  trend: 'up' | 'down' | 'stable';
}

const OutbreakSchema = new Schema<IOutbreak>({
  areaName: { type: String, required: true },
  riskLevel: { type: String, enum: ['High', 'Medium', 'Low'], required: true },
  lastUpdated: { type: Date, default: Date.now },
  cases: { type: Number, required: true },
  trend: { type: String, enum: ['up', 'down', 'stable'], required: true },
});

export default mongoose.models.Outbreak || mongoose.model<IOutbreak>('Outbreak', OutbreakSchema);