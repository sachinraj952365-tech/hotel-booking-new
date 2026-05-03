import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    try {
      console.log("Attempting to connect to MongoDB Atlas...");
      cached.promise = mongoose.connect(MONGODB_URI as string, opts).then((mongoose) => {
        console.log("✅ Successfully connected to MongoDB Atlas");
        return mongoose;
      });
    } catch (error) {
      console.error("❌ Failed to initiate MongoDB connection:", error);
      throw error;
    }
  }
  
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    console.error("❌ MongoDB connection error:", e);
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectToDatabase;
