import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import DiningReservation from "@/models/DiningReservation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, guests, reservationDate, reservationTime, message } = body;

    // Validate required fields
    if (!name || !email || !phone || !guests || !reservationDate || !reservationTime) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const newReservation = new DiningReservation({
      name,
      email,
      phone,
      guests,
      reservationDate: new Date(reservationDate),
      reservationTime,
      message,
      status: "pending"
    });

    await newReservation.save();
    console.log("✅ Reservation successfully saved to MongoDB Atlas. ID:", newReservation._id);

    return NextResponse.json({
      success: true,
      message: "Reservation received successfully!",
      data: newReservation
    });
  } catch (error: any) {
    console.error("Error creating dining reservation:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create reservation" },
      { status: 500 }
    );
  }
}
