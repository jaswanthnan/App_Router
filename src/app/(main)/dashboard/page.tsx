export default function DashboardPage() {
  const stats = [
    { label: "Total Candidates", value: "2,420", trend: "+12%", color: "text-blue-600", bg: "bg-blue-100" },
    { label: "Active Jobs", value: "18", trend: "+2", color: "text-emerald-600", bg: "bg-emerald-100" },
    { label: "Interviews Today", value: "5", trend: "Same", color: "text-purple-600", bg: "bg-purple-100" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
                <h3 className="text-3xl font-bold text-slate-800">{stat.value}</h3>
              </div>
              <div className={`px-2.5 py-1 rounded-full text-xs font-medium ${stat.bg} ${stat.color}`}>
                {stat.trend}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📈</div>
          <h3 className="text-xl font-semibold text-slate-700">Analytics Dashboard</h3>
          <p className="text-slate-500 mt-2">Charts and detailed metrics will appear here.</p>
        </div>
      </div>
    </div>
  );
}