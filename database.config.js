import mongoose from "mongoose";
import dotenv from "dotenv";
const MONGO_URI =
  "mongodb+srv://nifernandezpe:kytsLJAaZdFwkjPK@cluster0.79vlxcb.mongodb.net/";

dotenv.config();
export const connectToMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB: ", error);
  }
};
