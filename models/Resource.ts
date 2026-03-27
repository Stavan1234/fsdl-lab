import mongoose, { Schema, Document } from 'mongoose';

export interface IResource extends Document {
  name: string;
  total: number;
  available: number;
  status: string;
  critical: boolean;
}

const ResourceSchema = new Schema<IResource>({
  name: { type: String, required: true },
  total: { type: Number, required: true },
  available: { type: Number, required: true },
  status: { type: String, required: true },
  critical: { type: Boolean, required: true },
});

export default mongoose.models.Resource || mongoose.model<IResource>('Resource', ResourceSchema);