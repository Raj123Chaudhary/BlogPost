import mongoose, { Schema } from "mongoose";

const blogSchema = new Schema(
  {
    title: String,
    content: String,
    image: String,
  },
  { timestamps: true }, // gives createdAt
);

export default mongoose.model("Blog", blogSchema);
