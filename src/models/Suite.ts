import mongoose, { Document, Model, Schema } from "mongoose";

export interface ISuite extends Document {
  name: string;
  description: string;
  occupancy: string;
  amenities: string[];
  pricePerNight: number;
  image: string;
}

const SuiteSchema: Schema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    occupancy: { type: String, required: true },
    amenities: { type: [String], required: true },
    pricePerNight: { type: Number, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

const Suite: Model<ISuite> = mongoose.models.Suite || mongoose.model<ISuite>("Suite", SuiteSchema);

export default Suite;
