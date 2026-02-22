import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: String,
    company: String,
    location: String,
    salary: String,
    type: String,
    requiredSkills: [String]
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);