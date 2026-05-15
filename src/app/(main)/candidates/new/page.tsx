"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createCandidateAction } from "@/app/actions/candidateActions";
import Link from "next/link";

const initialState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm shadow-blue-500/30"
    >
      {pending ? "Adding Candidate..." : "Add Candidate"}
    </button>
  );
}

export default function NewCandidatePage() {
  // useFormState gives us inline error feedback directly from the Server Action
  const [state, formAction] = useFormState(createCandidateAction, initialState);

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/candidates" className="text-blue-600 hover:text-blue-800 font-medium">
          &larr; Back to Candidates
        </Link>
        <h1 className="text-3xl font-bold text-slate-800">Add New Candidate</h1>
      </div>

      <form action={formAction} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        {state?.message && !state.success && (
          <div className="p-4 rounded-xl bg-red-50 text-red-700 border border-red-100 font-medium text-sm">
            {state.message}
          </div>
        )}

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
            <input type="text" name="name" required className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Role</label>
            <input type="text" name="role" required className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Frontend Developer" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Skills (comma separated)</label>
          <input type="text" name="skills" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="React, TypeScript, Next.js" />
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Experience (Yrs)</label>
            <input type="number" name="experience" required min="0" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
            <select name="location" required className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option value="">Select Location...</option>
              <option value="Chittoor">Chittoor</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Chennai">Chennai</option>
              <option value="Hyderabad">Hyderabad</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
            <select name="status" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <SubmitButton />
        </div>
      </form>
    </div>
  );
}
