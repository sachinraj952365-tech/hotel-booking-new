import mongoose, { Document, Model, Schema } from "mongoose";

export interface IBooking extends Document {
  guestName: string;
  email: string;
  phone: string;
  suiteId: mongoose.Types.ObjectId;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  status: "pending" | "confirmed" | "cancelled";
  totalAmount: number;
  specialRequests?: string;
}

const BookingSchema: Schema = new Schema(
  {
    guestName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    suiteId: { type: Schema.Types.ObjectId, ref: "Suite", required: true },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    guests: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
    totalAmount: { type: Number, required: true },
    specialRequests: { type: String },
  },
  { timestamps: true }
);

const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);

export default Booking;
