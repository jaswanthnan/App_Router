"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-red-600">Something went wrong</h2>
      <p className="mt-2">{error.message}</p>

      <button
        onClick={reset}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
      >
        Try Again
      </button>
    </div>
  );
}