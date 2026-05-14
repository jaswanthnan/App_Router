import Link from "next/link";

export default function SearchPage() {
  return (
    <div>
      <div className="mt-6 bg-white p-6 rounded-xl shadow">
        <p>Try catch-all route:</p>

        <Link
          href="/search/react/developer/hyderabad"
          className="text-blue-600 underline"
        >
          Search React Developer Hyderabad
        </Link>
      </div>
    </div>
  );
}