import { connectDB } from "@/lib/mongodb";
import Candidate from "@/models/Candidate";
import CandidateFilterClient from "@/components/CandidateFilterClient";

export default async function CandidatesPage() {
  await connectDB();

  const candidates = await Candidate.find()
    .sort({ createdAt: -1 })
    .lean();

  const formattedCandidates = candidates.map((candidate: any) => ({
    _id: candidate._id.toString(),
    name: candidate.name,
    role: candidate.role,
    skills: candidate.skills,
    experience: candidate.experience,
    location: candidate.location,
    status: candidate.status,
  }));

  return (
    <div>
      <div className="flex justify-end mb-6">
        <a
          href="/candidates/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
        >
          + Add Candidate
        </a>
      </div>

      <CandidateFilterClient candidates={formattedCandidates} />
    </div>
  );
}