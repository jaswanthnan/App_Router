import { connectDB } from "@/lib/mongodb";
import Candidate from "@/models/Candidate";
import { notFound } from "next/navigation";
import Link from "next/link";
import EditForm from "./EditForm";

export default async function EditCandidatePage({ params }: { params: { id: string } }) {
  await connectDB();
  
  let candidate = null;
  try {
    candidate = await Candidate.findById(params.id).lean();
  } catch (e) {
    // Ignore invalid ObjectId format
  }

  if (!candidate) {
    notFound();
  }

  // Serializing for passage from Server to Client Component
  const serializedCandidate = {
    ...candidate,
    _id: candidate._id.toString()
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/candidates" className="text-blue-600 hover:text-blue-800 font-medium">
          &larr; Back to Candidates
        </Link>
        <h1 className="text-3xl font-bold text-slate-800">Edit Candidate</h1>
      </div>
      
      <EditForm candidate={serializedCandidate} />
    </div>
  );
}
