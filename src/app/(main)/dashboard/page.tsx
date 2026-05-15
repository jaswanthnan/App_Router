"use client";

import { useEffect, useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

interface Stats {
  totalCandidates: number;
  totalJobs: number;
  selectedCandidates: number;
  activeJobs: number;
}

export default function DashboardPage() {
  const [statsData, setStatsData] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(json => {
        if (json.success) setStatsData(json.data);
        setLoading(false);
      });
  }, []);

  const stats = [
    { label: "Total Candidates", value: statsData?.totalCandidates || 0, trend: "+12%", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Postings", value: statsData?.activeJobs || 0, trend: "+2", color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Selected", value: statsData?.selectedCandidates || 0, trend: "Selected", color: "text-purple-600", bg: "bg-purple-50" },
  ];

  const applicationData = [
    { name: 'Mon', applications: 40 },
    { name: 'Tue', applications: 30 },
    { name: 'Wed', applications: 60 },
    { name: 'Thu', applications: 45 },
    { name: 'Fri', applications: 85 },
    { name: 'Sat', applications: 35 },
    { name: 'Sun', applications: 25 },
  ];

  const statusData = [
    { name: 'Applied', value: 400 },
    { name: 'Interview', value: 300 },
    { name: 'Selected', value: statsData?.selectedCandidates || 0 },
    { name: 'Rejected', value: 100 },
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#ef4444'];

  if (loading) return <div className="p-12 text-center text-slate-400 font-bold">Loading Dashboard Stats...</div>;

  return (
    <div className="max-w-[1400px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-16 mt-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-50 hover:shadow-[0_30px_70px_rgba(0,0,0,0.06)] transition-all duration-500 transform hover:-translate-y-2 group cursor-pointer overflow-hidden relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-slate-50 to-transparent rounded-bl-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="relative z-10">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">{stat.label}</p>
              <div className="flex items-end justify-between">
                <h3 className="text-4xl font-black text-slate-800 tracking-tight">{stat.value.toLocaleString()}</h3>
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest shadow-sm ${stat.bg} ${stat.color}`}>
                  {stat.trend}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[50px] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-50 h-[450px]">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase">Application Volume</h3>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Real-time Data</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={applicationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#e2e8f0" fontSize={11} fontWeight="bold" tickLine={false} axisLine={false} tick={{ dy: 10 }} />
              <YAxis stroke="#e2e8f0" fontSize={11} fontWeight="bold" tickLine={false} axisLine={false} tick={{ dx: -5 }} />
              <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f8fafc" />
              <Tooltip
                contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px 20px' }}
                itemStyle={{ fontWeight: '900', fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="applications" name="Applications" stroke="#3b82f6" strokeWidth={5} fillOpacity={1} fill="url(#colorApps)" activeDot={{ r: 8, fill: '#3b82f6', stroke: '#fff', strokeWidth: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-[50px] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-50 h-[450px]">
          <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase mb-10">Candidate Pipeline</h3>
          <ResponsiveContainer width="100%" height="80%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="45%"
                innerRadius={75}
                outerRadius={100}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={8} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: '900', paddingTop: '30px', textTransform: 'uppercase', letterSpacing: '0.1em' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}