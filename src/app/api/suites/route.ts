import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Suite from "@/models/Suite";

const initialSuites = [
  {
    name: "Victorian Suite I",
    description: "A sanctuary of old-world charm with sweeping views of the Doon Valley. Features an original restored fireplace and a private balcony.",
    occupancy: "2 Adults",
    amenities: ["King Bed", "Private Balcony", "Fireplace", "Valley View"],
    pricePerNight: 25000,
    image: "/images/suite.png",
  },
  {
    name: "Victorian Suite II",
    description: "Elegant, spacious, and bathed in natural light. This suite offers a perfect blend of Victorian aesthetics and modern luxury.",
    occupancy: "2 Adults, 1 Child",
    amenities: ["King Bed", "Living Area", "Rain Shower", "Forest View"],
    pricePerNight: 28000,
    image: "/images/suite.png",
  },
  {
    name: "Elizabeth Lodge",
    description: "A standalone cottage offering ultimate privacy. Surrounded by ancient pines, it feels like a secret haven in the woods.",
    occupancy: "4 Adults",
    amenities: ["2 Bedrooms", "Private Garden", "Kitchenette", "Jacuzzi"],
    pricePerNight: 55000,
    image: "/images/suite.png",
  },
  {
    name: "Charlotte Tree House",
    description: "Elevate your stay—literally. Built among the treetops, this architectural marvel offers an immersive nature experience.",
    occupancy: "2 Adults",
    amenities: ["Queen Bed", "Panoramic Deck", "Glass Walls", "Stargazing Roof"],
    pricePerNight: 40000,
    image: "/images/suite.png",
  },
  {
    name: "Charlotte Tree House II",
    description: "Our newest addition to the canopy. A larger treehouse featuring an outdoor heated plunge pool overlooking the mist-covered mountains.",
    occupancy: "2 Adults",
    amenities: ["King Bed", "Plunge Pool", "Outdoor Shower", "Canopy View"],
    pricePerNight: 45000,
    image: "/images/suite.png",
  },
];

export async function GET() {
  try {
    await connectToDatabase();

    // Seed data if collection is empty
    const count = await Suite.countDocuments();
    if (count === 0) {
      await Suite.insertMany(initialSuites);
    }

    const suites = await Suite.find({}).sort({ pricePerNight: 1 });
    return NextResponse.json({ success: true, data: suites });
  } catch (error) {
    console.error("Error fetching suites:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch suites" },
      { status: 500 }
    );
  }
}
