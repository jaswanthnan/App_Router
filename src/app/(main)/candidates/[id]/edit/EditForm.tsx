"use client";

import { useFormState, useFormStatus } from "react-dom";
import { updateCandidateAction } from "@/app/actions/candidateActions";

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

export default function EditForm({ candidate }: { candidate: any }) {
  // Bind the candidate ID to the Server Action so it knows which record to update
  const updateActionWithId = updateCandidateAction.bind(null, candidate._id);
  const [state, formAction] = useFormState(updateActionWithId, initialState);

  return (
    <form action={formAction} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
      {state?.message && !state.success && (
        <div className="p-4 rounded-xl bg-red-50 text-red-700 border border-red-100 font-medium text-sm">
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
          <input type="text" name="name" defaultValue={candidate.name} required className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Role</label>
          <input type="text" name="role" defaultValue={candidate.role} required className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Skills (comma separated)</label>
        <input type="text" name="skills" defaultValue={candidate.skills?.join(", ")} className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Experience (Yrs)</label>
          <input type="number" name="experience" defaultValue={candidate.experience} required min="0" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
          <select name="location" defaultValue={candidate.location} required className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option value="">Select Location...</option>
            <option value="Chittoor">Chittoor</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chennai">Chennai</option>
            <option value="Hyderabad">Hyderabad</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
          <select name="status" defaultValue={candidate.status} className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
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
  );
}
