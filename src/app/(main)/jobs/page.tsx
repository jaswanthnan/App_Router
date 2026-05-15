import { connectDB } from "@/lib/mongodb";
import Job from "@/models/Job";
import JobForm from "./JobForm";
import JobListClient from "./JobListClient";
import CrashButton from "./CrashButton";

export default async function JobsPage() {
  await connectDB();

  const jobs = await Job.find().sort({ createdAt: -1 }).lean();

  const formattedJobs = jobs.map((job: any) => ({
    _id: job._id.toString(),
    title: job.title,
    company: job.company,
    location: job.location,
    type: job.type,
    experience: job.experience,
    salary: job.salary,
    skills: job.skills,
  }));

  return (
    <div>
      <div className="flex justify-end mb-6">
        <CrashButton />
      </div>

      <JobForm />

      <JobListClient jobs={formattedJobs} />
    </div>
  );
}