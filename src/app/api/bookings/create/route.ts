import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Booking from "@/models/Booking";
import Suite from "@/models/Suite";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { guestName, email, phone, suiteId, checkIn, checkOut, guests, specialRequests } = body;

    if (!guestName || !email || !phone || !suiteId || !checkIn || !checkOut || !guests) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    // Re-verify availability to prevent race conditions
    const overlappingBookings = await Booking.find({
      suiteId,
      status: { $ne: "cancelled" },
      checkIn: { $lt: checkOutDate },
      checkOut: { $gt: checkInDate },
    });

    if (overlappingBookings.length > 0) {
      return NextResponse.json(
        { success: false, error: "Suite is no longer available for these dates" },
        { status: 409 }
      );
    }

    // Get suite to calculate total amount
    const suite = await Suite.findById(suiteId);
    if (!suite) {
      return NextResponse.json({ success: false, error: "Suite not found" }, { status: 404 });
    }

    // Calculate nights
    const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const totalAmount = nights * suite.pricePerNight;

    const newBooking = new Booking({
      guestName,
      email,
      phone,
      suiteId,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests,
      specialRequests,
      totalAmount,
      status: "confirmed", // Auto-confirming for demo purposes
    });

    await newBooking.save();
    console.log("✅ Room Booking successfully saved to MongoDB Atlas. ID:", newBooking._id);

    return NextResponse.json({
      success: true,
      data: newBooking,
      message: "Booking confirmed successfully!",
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create booking" },
      { status: 500 }
    );
  }
}
