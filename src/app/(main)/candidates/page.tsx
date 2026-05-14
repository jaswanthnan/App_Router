import Link from "next/link";
import { candidates } from "@/data/candidates";

// Artificial delay to simulate a slow database or API call
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export default async function CandidatesPage() {
  // Await the delay, causing Next.js to show loading.tsx
  await delay(2000);

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-end items-center mb-8">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm shadow-blue-500/30">
          + Add Candidate
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-sm font-semibold text-slate-600">
                <th className="p-5">Name</th>
                <th className="p-5">Role</th>
                <th className="p-5">Experience</th>
                <th className="p-5">Status</th>
                <th className="p-5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {candidates.map((candidate) => (
                <tr key={candidate.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                        {candidate.name.charAt(0)}
                      </div>
                      <span className="font-medium text-slate-800">{candidate.name}</span>
                    </div>
                  </td>
                  <td className="p-5 text-slate-600">{candidate.role}</td>
                  <td className="p-5 text-slate-600">{candidate.experience} years</td>
                  <td className="p-5">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                      ${candidate.status === 'Selected' ? 'bg-emerald-100 text-emerald-800' : ''}
                      ${candidate.status === 'Interview' ? 'bg-blue-100 text-blue-800' : ''}
                      ${candidate.status === 'Applied' ? 'bg-slate-100 text-slate-800' : ''}
                    `}>
                      {candidate.status}
                    </span>
                  </td>
                  <td className="p-5">
                    <Link
                      href={`/candidates/${candidate.id}`}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-opacity"
                    >
                      View Profile &rarr;
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}