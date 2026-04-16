import { useState } from "react";
import { Plus, Search, MoreHorizontal, MapPin, Users, Package, DollarSign, Calendar, ChevronDown, TrendingUp } from "lucide-react";

const sites = [
  { id:1, name:"Skyline Tower", addr:"Andheri East, Mumbai", start:"10 Jan 2026", end:"31 Dec 2026", supervisor:"Arvind K.", engineers:["Ankit S.","Vijay S."], workers:12, labourCost:"₹82K", materialCost:"₹2.1L", balance:"₹74K", pct:62, status:"Active" },
  { id:2, name:"Bridge Road", addr:"Worli, Mumbai", start:"01 Feb 2026", end:"30 Nov 2026", supervisor:"Suresh M.", engineers:["Priya D."], workers:8, labourCost:"₹48K", materialCost:"₹3.2L", balance:"₹39K", pct:45, status:"Active" },
  { id:3, name:"Harbor Point", addr:"BKC, Mumbai", start:"15 Mar 2026", end:"28 Feb 2027", supervisor:"Rajesh P.", engineers:["Meena R."], workers:7, labourCost:"₹36K", materialCost:"₹98K", balance:"₹21K", pct:30, status:"Active" },
  { id:4, name:"Metro Link", addr:"Dadar, Mumbai", start:"01 Apr 2026", end:"31 Mar 2027", supervisor:"Mohan S.", engineers:["Deepa M."], workers:5, labourCost:"₹27K", materialCost:"₹54K", balance:"₹18K", pct:15, status:"Active" },
];

export function InternalSites() {
  const [expanded, setExpanded] = useState<number|null>(1);
  return (
    <div className="h-full bg-gray-50 font-sans text-xs overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-center gap-3 flex-shrink-0">
        <div><p className="text-xs font-bold text-gray-900">🏗️ Sites</p><p className="text-[9px] text-gray-400">{sites.length} active construction sites</p></div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5 border border-gray-100">
            <Search className="w-3 h-3 text-gray-400 flex-shrink-0" />
            <input readOnly className="bg-transparent text-[10px] text-gray-600 placeholder-gray-400 outline-none w-24" placeholder="Search sites…" />
          </div>
          <div className="relative">
            <select className="text-[9px] border border-gray-200 rounded-lg pl-2 pr-5 py-1.5 bg-white appearance-none text-gray-600"><option>All Status</option><option>Active</option><option>Completed</option></select>
            <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400 pointer-events-none" />
          </div>
          <button className="flex items-center gap-1 text-[9px] bg-emerald-600 text-white rounded-lg px-2.5 py-1.5 font-semibold"><Plus className="w-2.5 h-2.5"/>Add Site</button>
        </div>
      </div>

      {/* Summary row */}
      <div className="bg-white border-b border-gray-50 px-4 py-2 flex items-center gap-4 flex-shrink-0">
        {[{label:"Total Sites",val:"4",c:"text-blue-600"},{label:"Active Workers",val:"32",c:"text-emerald-600"},{label:"Total Labour Cost",val:"₹1.93L",c:"text-violet-600"},{label:"Total Material Cost",val:"₹6.44L",c:"text-amber-600"},{label:"Net Balance",val:"₹1.52L",c:"text-emerald-700"}].map(s=>(
          <div key={s.label} className="flex items-center gap-1.5">
            <span className={`text-sm font-bold ${s.c}`}>{s.val}</span>
            <span className="text-[8px] text-gray-400">{s.label}</span>
            {s!==null && <div className="w-px h-4 bg-gray-100 ml-1.5" />}
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-auto p-3 space-y-2">
        {sites.map(site=>(
          <div key={site.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Site card header */}
            <button className="w-full text-left px-3 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors" onClick={()=>setExpanded(expanded===site.id?null:site.id)}>
              <div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">🏗️</div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold text-gray-900">{site.name}</p>
                <p className="text-[8px] text-gray-400 flex items-center gap-1"><MapPin className="w-2.5 h-2.5"/>{site.addr}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-[9px] font-bold text-emerald-600">{site.balance}</p>
                  <p className="text-[8px] text-gray-400">Balance</p>
                </div>
                <div className="w-16">
                  <div className="flex justify-between mb-0.5">
                    <span className="text-[7px] text-gray-400">Progress</span>
                    <span className="text-[7px] font-medium text-blue-600">{site.pct}%</span>
                  </div>
                  <div className="h-1 bg-gray-100 rounded-full"><div className="h-1 bg-blue-500 rounded-full" style={{width:`${site.pct}%`}} /></div>
                </div>
                <span className="text-[8px] bg-emerald-100 text-emerald-700 font-semibold px-1.5 py-0.5 rounded-full">{site.status}</span>
                <MoreHorizontal className="w-3.5 h-3.5 text-gray-300" />
              </div>
            </button>

            {/* Expanded details */}
            {expanded===site.id && (
              <div className="border-t border-gray-50 px-3 py-2.5 bg-gray-50 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  {/* Team */}
                  <div className="bg-white rounded-lg border border-gray-100 p-2">
                    <p className="text-[8px] font-semibold text-gray-400 uppercase mb-1.5">Team</p>
                    <p className="text-[9px] text-gray-700"><span className="font-medium">Supervisor:</span> {site.supervisor}</p>
                    <p className="text-[9px] text-gray-700 mt-0.5"><span className="font-medium">Engineers:</span> {site.engineers.join(", ")}</p>
                    <div className="flex items-center gap-1 mt-1.5">
                      <Users className="w-3 h-3 text-gray-400" />
                      <span className="text-[9px] text-gray-600">{site.workers} workers assigned</span>
                    </div>
                  </div>
                  {/* Dates */}
                  <div className="bg-white rounded-lg border border-gray-100 p-2">
                    <p className="text-[8px] font-semibold text-gray-400 uppercase mb-1.5">Timeline</p>
                    <div className="flex items-center gap-1 text-[9px] text-gray-700"><Calendar className="w-3 h-3 text-gray-400"/><span className="font-medium">Start:</span> {site.start}</div>
                    <div className="flex items-center gap-1 mt-0.5 text-[9px] text-gray-700"><Calendar className="w-3 h-3 text-gray-400"/><span className="font-medium">End:</span> {site.end}</div>
                  </div>
                </div>
                {/* Costs */}
                <div className="grid grid-cols-3 gap-1.5">
                  {[{label:"Labour Cost",val:site.labourCost,icon:"👷",c:"text-blue-600 bg-blue-50"},{label:"Material Cost",val:site.materialCost,icon:"🧱",c:"text-orange-600 bg-orange-50"},{label:"Balance",val:site.balance,icon:"💰",c:"text-emerald-600 bg-emerald-50"}].map(s=>(
                    <div key={s.label} className={`${s.c} rounded-lg p-2 text-center`}>
                      <p className="text-base">{s.icon}</p>
                      <p className="text-[10px] font-bold">{s.val}</p>
                      <p className="text-[8px] opacity-70">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-1.5">
                  <button className="flex-1 text-[9px] py-1.5 rounded-lg bg-blue-600 text-white font-semibold">View Attendance</button>
                  <button className="flex-1 text-[9px] py-1.5 rounded-lg bg-orange-500 text-white font-semibold">View Materials</button>
                  <button className="flex-1 text-[9px] py-1.5 rounded-lg bg-emerald-600 text-white font-semibold">View Cashbook</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
