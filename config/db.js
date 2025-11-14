import mongoose from "mongoose";
import dotenv from "dotenv";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`mongodb connected successfully.`);
  } catch (err) {
    console.error(`Conection failed`, err.message);
    process.exit(1);
  }
};

export default connectDB;
