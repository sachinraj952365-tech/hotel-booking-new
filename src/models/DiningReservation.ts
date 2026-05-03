import mongoose, { Document, Model, Schema } from "mongoose";

export interface IDiningReservation extends Document {
  name: string;
  email: string;
  phone: string;
  guests: number;
  reservationDate: Date;
  reservationTime: string;
  message?: string;
  status: "pending" | "confirmed" | "cancelled";
}

const DiningReservationSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    guests: { type: Number, required: true, min: 1 },
    reservationDate: { type: Date, required: true },
    reservationTime: { type: String, required: true },
    message: { type: String },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const DiningReservation: Model<IDiningReservation> = mongoose.models.DiningReservation || mongoose.model<IDiningReservation>("DiningReservation", DiningReservationSchema);

export default DiningReservation;
