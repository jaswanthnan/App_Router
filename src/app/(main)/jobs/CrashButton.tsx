"use client";

import { useState } from "react";

export default function CrashButton() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    throw new Error("Simulated Database Crash! (Triggered by button)");
  }

  return (
    <button
      onClick={() => setHasError(true)}
      className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg font-medium transition-colors"
    >
      🚨 Simulate Crash
    </button>
  );
}
