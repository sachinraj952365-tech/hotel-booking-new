import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Booking from "@/models/Booking";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { suiteId, checkIn, checkOut } = body;

    if (!suiteId || !checkIn || !checkOut) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: suiteId, checkIn, checkOut" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Parse dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    // Find any overlapping booking for this suite
    // An overlapping booking means:
    // Existing checkIn is before Requested checkOut
    // AND Existing checkOut is after Requested checkIn
    // AND status is not cancelled
    const overlappingBookings = await Booking.find({
      suiteId,
      status: { $ne: "cancelled" },
      checkIn: { $lt: checkOutDate },
      checkOut: { $gt: checkInDate },
    });

    if (overlappingBookings.length > 0) {
      return NextResponse.json({
        success: true,
        available: false,
        message: "Suite is not available for the selected dates.",
      });
    }

    return NextResponse.json({
      success: true,
      available: true,
      message: "Suite is available!",
    });
  } catch (error) {
    console.error("Error checking availability:", error);
    return NextResponse.json(
      { success: false, error: "Failed to check availability" },
      { status: 500 }
    );
  }
}
