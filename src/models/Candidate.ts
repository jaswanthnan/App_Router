import mongoose, { Schema, models } from "mongoose";

const candidateSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    skills: {
      type: [String],
      default: [],
    },
    experience: {
      type: Number,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: String,
    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"],
      default: "Applied",
    },
    score: {
      type: Number,
      default: 0,
    },
    cvText: String,
    aiSummary: String,
  },
  { timestamps: true }
);

const Candidate =
  models.Candidate || mongoose.model("Candidate", candidateSchema);

export default Candidate;
