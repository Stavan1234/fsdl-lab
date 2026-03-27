import mongoose, { Schema, Document } from 'mongoose';

export interface IHospital extends Document {
  name: string;
  district: string;
  beds: number;
  occupancy: number;
  phone: string;
  website: string;
  specialties: string[];
  rating: number;
}

const HospitalSchema = new Schema<IHospital>({
  name: { type: String, required: true },
  district: { type: String, required: true },
  beds: { type: Number, required: true },
  occupancy: { type: Number, required: true },
  phone: { type: String, required: true },
  website: { type: String, required: true },
  specialties: { type: [String], required: true },
  rating: { type: Number, required: true },
});

export default mongoose.models.Hospital || mongoose.model<IHospital>('Hospital', HospitalSchema);