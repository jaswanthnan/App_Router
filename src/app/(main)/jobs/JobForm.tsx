"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { createJobAction } from "@/app/actions/jobActions";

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
      {pending ? "Adding Job..." : "+ Add Job"}
    </button>
  );
}

export default function JobForm() {
  const [state, formAction] = useFormState(createJobAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
      setIsOpen(false);
    }
  }, [state?.success]);

  if (!isOpen) {
    return (
      <div className="mb-8 flex justify-end">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/30 flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Post New Job
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 mt-2 mb-8 relative animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
        <h2 className="text-xl font-bold text-slate-800">Post a New Job</h2>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="text-slate-400 hover:text-slate-700 transition-colors bg-slate-50 hover:bg-slate-100 p-1.5 rounded-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      {state?.message && !state.success && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 border border-red-100 font-medium text-sm">
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-3 gap-5 items-end mb-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Job Title</label>
          <input type="text" name="title" required className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. React Developer" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Company</label>
          <input type="text" name="company" required className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Google" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
          <select name="location" required className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option value="">Select Location...</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chennai">Chennai</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Pune">Pune</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 items-end mb-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Job Type</label>
          <select name="type" className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Experience</label>
          <input type="text" name="experience" className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 2-4 years" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Salary Range</label>
          <input type="text" name="salary" className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. $100k - $120k" />
        </div>
      </div>

      <div className="mb-5">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Required Skills (comma separated)</label>
        <input type="text" name="skills" className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. React, Node.js, MongoDB" />
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="px-6 py-2.5 rounded-lg font-medium text-slate-600 bg-white border border-slate-300 hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <SubmitButton />
      </div>
    </form>
  );
}
