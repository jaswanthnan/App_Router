"use client";

import { useState } from "react";

const jobs = [
  {
    id: 1,
    title: "React Developer",
    company: "Google",
    location: "Hyderabad",
  },
  {
    id: 2,
    title: "Node.js Developer",
    company: "Infosys",
    location: "Bangalore",
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "Wipro",
    location: "Chennai",
  },
];

export default function JobsPage() {
  const [hasError, setHasError] = useState(false);

  // If the state is true, we throw a deliberate error to trigger error.tsx
  if (hasError) {
    throw new Error("Simulated Database Crash! (Triggered by button)");
  }

  return (
    <div>
      <div className="flex justify-end items-center">
        <button 
          onClick={() => setHasError(true)}
          className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg font-medium transition-colors"
        >
          🚨 Simulate Crash
        </button>
      </div>

      <div className="grid grid-cols-3 gap-5 mt-6">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-xl font-bold">{job.title}</h2>
            <p className="text-gray-600">{job.company}</p>
            <p className="text-sm">{job.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}