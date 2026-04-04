import mongoose, { Schema } from "mongoose";

const userModel = new Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
      minlength: 2,
      maxlength: 50,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, select: false, minlength: 6 },
  },
  { timestamps: true },
);
const User = mongoose.model("User", userModel);
export default User;
