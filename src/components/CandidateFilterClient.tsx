"use client";

import { useState, useOptimistic, startTransition } from "react";
import { createPortal } from "react-dom";
import { deleteCandidateAction, bulkDeleteCandidatesAction } from "@/app/actions/candidateActions";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

// Register all Community features for AG Grid
ModuleRegistry.registerModules([AllCommunityModule]);

type Candidate = {
  _id: string;
  name: string;
  role: string;
  skills: string[];
  experience: number;
  location: string;
  status: string;
};

const SkillsCellRenderer = (params: any) => {
  const [expanded, setExpanded] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const skills = params.value || [];

  if (!skills.length) return <span className="text-gray-400 text-sm">No skills</span>;

  const handleMouseEnter = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ x: rect.left, y: rect.bottom + 8 });
    setExpanded(true);
  };

  return (
    <div className="flex items-center h-full">
      <span className="text-sm text-slate-600 truncate whitespace-nowrap">
        {skills.slice(0, 3).join(", ")}
      </span>
      {skills.length > 3 && (
        <span
          onMouseEnter={handleMouseEnter}
          onMouseLeave={() => setExpanded(false)}
          className="ml-2 bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-bold border border-blue-100 cursor-help whitespace-nowrap shadow-sm"
        >
          +{skills.length - 3}
        </span>
      )}

      {expanded && skills.length > 3 && typeof document !== 'undefined' && createPortal(
        <div
          style={{ position: 'fixed', left: Math.max(10, coords.x - 100), top: coords.y, zIndex: 999999 }}
          className="bg-white border border-slate-200 shadow-2xl rounded-lg p-4 min-w-[250px] pointer-events-none animate-in fade-in zoom-in-95 duration-200"
        >
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">All Candidate Skills</h4>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill: string, idx: number) => (
              <span key={idx} className="bg-slate-50 text-slate-700 px-2.5 py-1 rounded-md text-xs font-medium border border-slate-200">
                {skill}
              </span>
            ))}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default function CandidateFilterClient({
  candidates,
}: {
  candidates: Candidate[];
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Optimistic UI for instant deletion feedback
  const [optimisticCandidates, dispatchOptimistic] = useOptimistic(
    candidates,
    (state, action: { type: string, payload: string }) => {
      if (action.type === "delete") {
        return state.filter(c => c._id !== action.payload);
      }
      return state;
    }
  );

  const filteredCandidates = optimisticCandidates.filter((candidate) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      candidate.name.toLowerCase().includes(searchText) ||
      candidate.role.toLowerCase().includes(searchText) ||
      candidate.location.toLowerCase().includes(searchText) ||
      candidate.skills.join(" ").toLowerCase().includes(searchText);

    const matchesStatus =
      status === "All" || candidate.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <aside className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 h-fit">
        <h2 className="text-xl font-bold mb-4 text-slate-800">Filters</h2>

        <input
          type="text"
          placeholder="Search candidate..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-slate-200 p-3 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border border-slate-200 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        >
          <option value="All">All Status</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
      </aside>

      <section className="w-full overflow-hidden">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-4 gap-4 min-h-[60px]">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              All Candidates
            </h2>
            <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full mt-2 inline-block">
              Total: {filteredCandidates.length}
            </span>
          </div>

          {selectedIds.length > 0 && (
            <div className="flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-lg border border-blue-100 animate-in fade-in slide-in-from-top-2">
              <span className="text-sm font-medium text-blue-800">
                {selectedIds.length} selected
              </span>
              <button
                onClick={() => alert(`Exporting CVs for: ${selectedIds.join(', ')}`)}
                className="text-sm bg-white hover:bg-blue-600 hover:text-white text-blue-600 border border-blue-200 px-3 py-1.5 rounded-md transition-colors font-medium shadow-sm"
              >
                Export CV
              </button>
              <button
                onClick={async () => {
                  startTransition(() => {
                    selectedIds.forEach(id => {
                      dispatchOptimistic({ type: "delete", payload: id });
                    });
                  });
                  await bulkDeleteCandidatesAction(selectedIds);
                  setSelectedIds([]);
                }}
                className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md transition-colors font-medium shadow-sm flex items-center gap-1.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                Delete
              </button>
            </div>
          )}
        </div>

        <div
          className="ag-theme-quartz bg-white rounded-xl border border-slate-200 shadow-sm w-full overflow-hidden"
          style={{
            '--ag-header-background-color': '#f8fafc',
            '--ag-border-color': '#e2e8f0',
            '--ag-row-border-color': '#f1f5f9',
            '--ag-row-hover-color': '#f8fafc',
            '--ag-checkbox-checked-color': '#3b82f6',
            '--ag-header-column-separator-display': 'none',
          } as React.CSSProperties}
        >
          <AgGridReact
            theme="legacy"
            rowData={filteredCandidates}
            getRowId={(params: any) => params.data._id}
            rowSelection="multiple"
            suppressRowClickSelection={true}
            onSelectionChanged={(params: any) => {
              const selectedNodes = params.api.getSelectedNodes();
              setSelectedIds(selectedNodes.map((node: any) => node.data._id));
            }}
            domLayout="autoHeight"
            columnDefs={[
              {
                headerCheckboxSelection: true,
                checkboxSelection: true,
                width: 50,
                sortable: false,
                filter: false,
                pinned: 'left'
              },
              {
                headerName: "Name",
                field: "name",
                cellRenderer: (params: any) => {
                  const initial = params.value ? params.value.charAt(0).toUpperCase() : '?';
                  return (
                    <div className="flex items-center gap-3 h-full">
                      <div className="w-9 h-9 min-w-[36px] rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-sm text-white flex items-center justify-center font-bold text-sm">
                        {initial}
                      </div>
                      <span className="font-semibold text-slate-800">{params.value}</span>
                    </div>
                  );
                },
                flex: 1.2,
              },
              {
                headerName: "Email",
                valueGetter: (params: any) => `${params.data.name.split(' ')[0].toLowerCase()}@gmail.com`,
                cellRenderer: (params: any) => (
                  <div className="flex items-center h-full">
                    <span className="text-sm text-slate-600">{params.value}</span>
                  </div>
                ),
                flex: 1.5,
              },
              {
                field: "skills",
                headerName: "Skills",
                cellRenderer: SkillsCellRenderer,
                flex: 1.5,
              },
              {
                field: "status",
                headerName: "Status",
                cellRenderer: (params: any) => {
                  const status = params.value;
                  let bg = 'bg-slate-100';
                  let text = 'text-slate-600';

                  if (status === 'Selected' || status === 'HIRED') { bg = 'bg-emerald-50'; text = 'text-emerald-600 border border-emerald-200'; }
                  else if (status === 'Rejected') { bg = 'bg-red-50'; text = 'text-red-600 border border-red-200'; }
                  else if (status === 'Interview') { bg = 'bg-purple-50'; text = 'text-purple-600 border border-purple-200'; }
                  else if (status === 'Applied') { bg = 'bg-blue-50'; text = 'text-blue-600 border border-blue-200'; }

                  return (
                    <div className="flex items-center h-full">
                      <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase shadow-sm ${bg} ${text}`}>
                        {status}
                      </span>
                    </div>
                  );
                },
                width: 140,
              },
              {
                headerName: "Action",
                cellRenderer: (params: any) => (
                  <div className="flex justify-end gap-2 items-center h-full pr-4">
                    <a
                      href={`/candidates/${params.data._id}/edit`}
                      className="text-slate-400 hover:text-blue-600 transition-colors"
                      title="Edit"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </a>
                    <button
                      onClick={async () => {
                        startTransition(() => {
                          dispatchOptimistic({ type: "delete", payload: params.data._id });
                        });
                        await deleteCandidateAction(params.data._id);
                      }}
                      className="text-slate-400 hover:text-red-600 transition-colors ml-2"
                      title="Delete"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  </div>
                ),
                width: 100,
                sortable: false,
                filter: false,
              }
            ]}
            rowHeight={65}
            headerHeight={50}
            pagination={true}
            paginationPageSize={5}
            paginationPageSizeSelector={[5, 10, 15, 20]}
            defaultColDef={{
              sortable: true,
              resizable: true,
            }}
          />
        </div>
      </section>
    </div>
  );
}
