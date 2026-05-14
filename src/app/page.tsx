import Link from "next/link";

export default function HomePage() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-slate-100">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <h1 className="text-3xl font-bold">Next.js 14 App Router</h1>
                <p className="mt-3 text-gray-600">Route shell project</p>

                <Link
                    href="/dashboard"
                    className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                    Go to Dashboard
                </Link>
            </div>
        </main>
    );
}