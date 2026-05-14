import Modal from "@/components/Modal";
import { candidates } from "@/data/candidates";
import { notFound } from "next/navigation";

interface CandidateModalProps {
  params: { id: string };
}

export default function CandidateModalPage({ params }: CandidateModalProps) {
  const candidate = candidates.find((item) => item.id === params.id);

  if (!candidate) {
    notFound();
  }

  return (
    <Modal>
      <div className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-2xl">
            {candidate.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{candidate.name}</h1>
            <p className="text-slate-500">{candidate.role}</p>
          </div>
        </div>
        
        <div className="space-y-4 text-sm border-t border-slate-100 pt-6">
          <div className="flex justify-between">
            <span className="text-slate-500">Experience</span>
            <span className="font-medium text-slate-800">{candidate.experience} years</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Status</span>
            <span className="font-medium text-slate-800">{candidate.status}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <div className="flex gap-3">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition-colors">
              Schedule Interview
            </button>
            <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 rounded-lg font-medium transition-colors">
              Reject
            </button>
          </div>
          <a 
            href={`/candidates/${candidate.id}`} 
            className="w-full text-center py-2 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors"
          >
            View Full Profile
          </a>
        </div>
      </div>
    </Modal>
  );
}