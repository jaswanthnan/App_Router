"use client";

import { useOptimistic, startTransition } from "react";
import { deleteJobAction } from "@/app/actions/jobActions";
import Link from "next/link";

export default function JobListClient({ jobs }: { jobs: any[] }) {
  const [optimisticJobs, dispatchOptimistic] = useOptimistic(
    jobs,
    (state, action: { type: string, payload: string }) => {
      if (action.type === "delete") {
        return state.filter(job => job._id !== action.payload);
      }
      return state;
    }
  );

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Active Postings</h2>
          <p className="text-slate-500 text-sm mt-1">Manage and track your published job roles</p>
        </div>
        <div className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-600 border border-slate-200">
          {optimisticJobs.length} Positions
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {optimisticJobs.map((job) => (
          <div
            key={job._id}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg shadow-sm">
                  {job.company ? job.company.charAt(0).toUpperCase() : '?'}
                </div>
                <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-md text-[10px] font-bold tracking-wider uppercase">
                  {job.type}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors mb-1">{job.title}</h3>
              <p className="text-slate-500 font-medium mb-4">{job.company}</p>

              <div className="space-y-3 py-4 border-y border-slate-50">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <span className="w-5 h-5 flex items-center justify-center bg-slate-100 rounded-md text-xs">📍</span>
                  {job.location}
                </div>
                {job.experience && (
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <span className="w-5 h-5 flex items-center justify-center bg-slate-100 rounded-md text-xs">⏱</span>
                    {job.experience}
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                  <span className="w-5 h-5 flex items-center justify-center bg-slate-100 rounded-md text-xs">💰</span>
                  {job.salary || "Not Disclosed"}
                </div>
              </div>

              {job.skills && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.skills.split(',').slice(0, 3).map((skill: string, i: number) => (
                    <span key={i} className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium border border-slate-200">
                      {skill.trim()}
                    </span>
                  ))}
                  {job.skills.split(',').length > 3 && (
                    <span className="text-[11px] text-slate-400 font-medium self-center">
                      +{job.skills.split(',').length - 3} more
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-50">
              <Link
                href={`/jobs/${job._id}/edit`}
                className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-sm font-bold transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                Edit
              </Link>

              <button
                onClick={async () => {
                  if (confirm("Are you sure you want to delete this job posting?")) {
                    startTransition(() => {
                      dispatchOptimistic({ type: "delete", payload: job._id });
                    });
                    await deleteJobAction(job._id);
                  }
                }}
                className="flex items-center gap-1.5 text-slate-400 hover:text-red-600 text-sm font-bold transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {optimisticJobs.length === 0 && (
        <div className="w-full bg-white border-2 border-dashed border-slate-200 rounded-3xl py-16 text-center">
          <div className="text-4xl mb-4">📁</div>
          <h3 className="text-lg font-bold text-slate-800">No active job postings</h3>
          <p className="text-slate-500 mt-1">Get started by posting your first job opportunity.</p>
        </div>
      )}
    </div>
  );
}
