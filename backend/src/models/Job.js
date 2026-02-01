import mongoose from "mongoose";

const schema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  description: String,
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.model("Job", schema);
