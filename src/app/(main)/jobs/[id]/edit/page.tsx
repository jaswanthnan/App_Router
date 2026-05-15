import { connectDB } from "@/lib/mongodb";
import Job from "@/models/Job";
import { notFound } from "next/navigation";
import Link from "next/link";
import EditJobForm from "./EditJobForm";

export default async function EditJobPage({ params }: { params: { id: string } }) {
  await connectDB();
  
  let job = null;
  try {
    job = await Job.findById(params.id).lean();
  } catch (e) {
    // Ignore invalid ObjectId
  }

  if (!job) {
    notFound();
  }

  const serializedJob = {
    ...job,
    _id: job._id.toString()
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/jobs" className="text-blue-600 hover:text-blue-800 font-medium">
          &larr; Back to Jobs
        </Link>
        <h1 className="text-3xl font-bold text-slate-800">Edit Job Posting</h1>
      </div>
      
      <EditJobForm job={serializedJob} />
    </div>
  );
}
