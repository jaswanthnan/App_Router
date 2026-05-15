"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{ candidates: any[], jobs: any[] } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length < 2) {
      setResults(null);
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      setLoading(true);
      fetch(`/api/search?q=${query}`)
        .then(res => res.json())
        .then(json => {
          if (json.success) setResults(json.data);
          setLoading(false);
        });
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in duration-700">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-slate-800 tracking-tighter mb-4 uppercase">Search Everything</h1>
        <p className="text-slate-400 font-bold text-lg tracking-tight">Find candidates, jobs, and applications across your entire workspace.</p>
      </div>

      <div className="relative mb-12">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
          <span className="text-2xl">🔍</span>
        </div>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, email, skills, or job title..." 
          className="w-full bg-white border-none p-6 pl-16 rounded-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.04)] focus:ring-4 focus:ring-blue-500/20 font-bold text-lg text-slate-600 placeholder:text-slate-300 transition-all"
        />
        {loading && (
          <div className="absolute right-6 top-1/2 -translate-y-1/2">
            <div className="w-6 h-6 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      <div className="space-y-10">
        {results?.candidates && results.candidates.length > 0 && (
          <div>
            <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 ml-4">Matched Candidates</h2>
            <div className="grid gap-4">
              {results.candidates.map((c: any) => (
                <Link key={c._id} href={`/candidates/${c._id}`} className="block bg-white p-6 rounded-3xl shadow-sm border border-slate-50 hover:shadow-xl hover:scale-[1.02] transition-all group">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center font-black text-xl">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-black text-slate-800 group-hover:text-blue-600 transition-colors">{c.name}</h3>
                      <p className="text-xs font-bold text-slate-400">{c.role} • {c.location}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {results?.jobs && results.jobs.length > 0 && (
          <div>
            <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 ml-4">Matched Jobs</h2>
            <div className="grid gap-4">
              {results.jobs.map((j: any) => (
                <Link key={j._id} href={`/jobs`} className="block bg-white p-6 rounded-3xl shadow-sm border border-slate-50 hover:shadow-xl hover:scale-[1.02] transition-all group">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center font-black text-xl">
                      💼
                    </div>
                    <div>
                      <h3 className="font-black text-slate-800 group-hover:text-emerald-600 transition-colors">{j.title}</h3>
                      <p className="text-xs font-bold text-slate-400">{j.company} • {j.location}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {query.length >= 2 && !loading && (!results?.candidates?.length) && (!results?.jobs?.length) && (
          <div className="text-center py-20 bg-white rounded-[50px] border-2 border-dashed border-slate-100">
            <span className="text-6xl block mb-6">🕵️‍♂️</span>
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">No Results Found</h3>
            <p className="text-slate-400 font-bold mt-2">Try searching for something else or check your spelling.</p>
          </div>
        )}
      </div>
    </div>
  );
}