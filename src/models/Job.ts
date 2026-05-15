import mongoose, { Schema, models } from "mongoose";

const jobSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: "Full-time",
    },
    experience: {
      type: String,
      default: "Not Specified",
    },
    salary: {
      type: String,
      default: "Not Disclosed",
    },
    skills: {
      type: String,
      default: "",
    },
    department: {
      type: String,
      default: "Engineering",
    },
    status: {
      type: String,
      default: "ACTIVE",
    },
    openings: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

const Job = models.Job || mongoose.model("Job", jobSchema);

export default Job;
