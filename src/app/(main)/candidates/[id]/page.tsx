import { candidates } from "@/data/candidates";
import { notFound } from "next/navigation";

interface CandidateDetailProps {
  params: {
    id: string;
  };
}

export default function CandidateDetailPage({ params }: CandidateDetailProps) {
  const candidate = candidates.find((item) => item.id === params.id);

  if (!candidate) {
    notFound();
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold">{candidate.name}</h1>
      <p className="mt-2 text-gray-600">Role: {candidate.role}</p>
      <p>Experience: {candidate.experience} years</p>
      <p>Status: {candidate.status}</p>
    </div>
  );
}