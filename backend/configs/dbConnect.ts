import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const dbConnect = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONOGODB_URI as string);
    console.log("database connected successfully");
  } catch (error) {
    console.log("Database connection failed ", error);
    process.exit(1);
  }
};
export default dbConnect;
