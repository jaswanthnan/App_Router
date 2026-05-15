"use client";

import { useFormState, useFormStatus } from "react-dom";
import { updateJobAction } from "@/app/actions/jobActions";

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
      {pending ? "Saving..." : "Save Changes"}
    </button>
  );
}

export default function EditJobForm({ job, isModal = false }: { job: any, isModal?: boolean }) {
  const updateActionWithId = updateJobAction.bind(null, job._id);
  const [state, formAction] = useFormState(updateActionWithId, initialState);

  return (
    <form action={formAction} className={`${isModal ? '' : 'bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-6'}`}>
      {!isModal && <h2 className="text-xl font-bold mb-4">Edit Job</h2>}
      
      {state?.message && (
        <div className={`mb-4 p-3 rounded-xl border font-medium text-sm ${state.success ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-3 gap-5 items-end mb-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Job Title</label>
          <input type="text" name="title" defaultValue={job.title} required className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Company</label>
          <input type="text" name="company" defaultValue={job.company} required className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
          <select name="location" defaultValue={job.location} required className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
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
          <select name="type" defaultValue={job.type} className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Experience</label>
          <input type="text" name="experience" defaultValue={job.experience} className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Salary Range</label>
          <input type="text" name="salary" defaultValue={job.salary} className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>

      <div className="mb-5">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Required Skills (comma separated)</label>
        <input type="text" name="skills" defaultValue={job.skills} className="w-full border border-slate-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      
      <div className="mt-5 flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
