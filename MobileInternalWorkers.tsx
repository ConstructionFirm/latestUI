import { useState } from "react";
import { Plus, Search, Phone, MapPin, Filter } from "lucide-react";

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-300 flex items-center justify-center">
      <div className="relative rounded-[2rem] border-[5px] border-gray-800 bg-gray-800 shadow-2xl overflow-hidden w-56">
        <div className="absolute -left-[5px] top-14 w-[4px] h-6 bg-gray-700 rounded-l-sm" />
        <div className="absolute -left-[5px] top-24 w-[4px] h-9 bg-gray-700 rounded-l-sm" />
        <div className="absolute -right-[5px] top-18 w-[4px] h-12 bg-gray-700 rounded-r-sm" />
        <div className="flex flex-col rounded-[1.7rem] overflow-hidden bg-white h-full">
          <div className="bg-white px-3 pt-1.5 pb-0.5 flex items-center justify-between relative flex-shrink-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-3 bg-gray-800 rounded-b-xl" />
            <span className="text-[7px] font-bold text-gray-800 z-10">9:41</span>
            <div className="flex items-center gap-0.5 z-10">
              <div className="flex items-end gap-px h-1.5">{[1,2,3,4].map(h=><div key={h} className="w-px bg-gray-800" style={{height:`${h*25}%`}} />)}</div>
              <div className="w-3 h-1.5 border border-gray-800 rounded-sm overflow-hidden ml-0.5"><div className="bg-gray-800 w-4/5 h-full" /></div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto flex flex-col">{children}</div>
        </div>
      </div>
    </div>
  );
}

const workers = [
  { name:"Raj Kumar", desig:"Mason", site:"Skyline Tower", wage:650, status:"Active", gender:"M" },
  { name:"Priya Devi", desig:"Labour", site:"Bridge Road", wage:500, status:"Active", gender:"F" },
  { name:"Suresh Nair", desig:"Carpenter", site:"Harbor Point", wage:700, status:"Active", gender:"M" },
  { name:"Meena R.", desig:"Helper", site:"Metro Link", wage:450, status:"Active", gender:"F" },
  { name:"Vijay Singh", desig:"Barmender", site:"Skyline Tower", wage:720, status:"Active", gender:"M" },
  { name:"Ankit Sharma", desig:"Mason", site:"Bridge Road", wage:650, status:"Inactive", gender:"M" },
  { name:"Deepa M.", desig:"Labour", site:"Skyline Tower", wage:500, status:"Active", gender:"F" },
];

const desigColors: Record<string,string> = {
  Mason:"bg-blue-100 text-blue-700",Labour:"bg-violet-100 text-violet-700",
  Carpenter:"bg-amber-100 text-amber-700",Helper:"bg-gray-100 text-gray-600",Barmender:"bg-emerald-100 text-emerald-700",
};
const avatarColors = ["bg-blue-500","bg-violet-500","bg-emerald-500","bg-pink-500","bg-amber-500","bg-cyan-500","bg-rose-500"];

export function MobileInternalWorkers() {
  const [tab, setTab] = useState("All");
  const filtered = tab==="All" ? workers : tab==="Active" ? workers.filter(w=>w.status==="Active") : workers.filter(w=>w.status==="Inactive");

  return (
    <PhoneFrame>
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-violet-500 px-3 py-2 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-[10px] font-bold text-white">👥 Workers</p>
          <p className="text-[8px] text-violet-100">{workers.length} total · {workers.filter(w=>w.status==="Active").length} active</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center"><Filter className="w-3 h-3 text-white"/></button>
          <button className="w-6 h-6 bg-white rounded-lg flex items-center justify-center"><Plus className="w-3 h-3 text-violet-600"/></button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-1 px-2.5 py-2 bg-gray-50 flex-shrink-0">
        {[{l:"Total",v:workers.length,c:"text-violet-600",bg:"bg-violet-50"},{l:"Active",v:workers.filter(w=>w.status==="Active").length,c:"text-emerald-600",bg:"bg-emerald-50"},{l:"Avg Wage",v:"₹603",c:"text-blue-600",bg:"bg-blue-50"}].map(s=>(
          <div key={s.l} className={`${s.bg} rounded-lg p-1.5 text-center`}>
            <p className={`text-xs font-bold ${s.c}`}>{s.v}</p>
            <p className="text-[7px] text-gray-400">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="px-2.5 py-1.5 flex-shrink-0 border-b border-gray-50">
        <div className="flex items-center gap-1.5 bg-gray-100 rounded-xl px-2.5 py-1.5">
          <Search className="w-3 h-3 text-gray-400 flex-shrink-0"/>
          <span className="text-[9px] text-gray-400">Search worker…</span>
        </div>
      </div>

      {/* Status tabs */}
      <div className="flex gap-1 px-2.5 pb-1.5 pt-1.5 flex-shrink-0">
        {["All","Active","Inactive"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} className={`flex-1 py-1 rounded-lg text-[8px] font-semibold transition-all ${tab===t?"bg-violet-600 text-white":"bg-gray-100 text-gray-500"}`}>{t}</button>
        ))}
      </div>

      {/* Search */}
      <div className="px-2.5 pb-1.5 flex-shrink-0">
        <div className="flex items-center gap-1.5 bg-gray-100 rounded-xl px-2.5 py-1.5">
          <Search className="w-3 h-3 text-gray-400 flex-shrink-0"/>
          <span className="text-[9px] text-gray-400">Search workers…</span>
        </div>
      </div>

      {/* Site filter chips */}
      <div className="flex gap-1 px-2.5 pb-1 overflow-x-auto flex-shrink-0">
        {["All Sites","Skyline","Bridge","Harbor","Metro"].map((s,i)=>(
          <button key={s} className={`text-[7px] px-1.5 py-0.5 rounded-full whitespace-nowrap flex-shrink-0 font-medium ${i===0?"bg-violet-600 text-white":"bg-gray-100 text-gray-500"}`}>{s}</button>
        ))}
      </div>

      {/* Worker cards */}
      <div className="flex-1 overflow-y-auto px-2.5 py-1 space-y-1.5">
        {filtered.map((w,i)=>(
          <div key={i} className="bg-white rounded-xl border border-gray-100 p-2 flex items-center gap-2">
            <div className={`w-8 h-8 ${avatarColors[i%avatarColors.length]} rounded-xl flex items-center justify-center text-white text-[8px] font-bold flex-shrink-0`}>
              {w.name.split(" ").map(n=>n[0]).join("")}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <p className="text-[9px] font-semibold text-gray-800 leading-tight">{w.name}</p>
                <span className="text-[7px] text-gray-400">({w.gender})</span>
              </div>
              <span className={`text-[7px] font-semibold px-1 py-0.5 rounded-full ${desigColors[w.desig]??""}`}>{w.desig}</span>
              <div className="flex items-center gap-0.5 mt-0.5">
                <MapPin className="w-2 h-2 text-gray-400 flex-shrink-0"/>
                <p className="text-[7px] text-gray-400 truncate">{w.site}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-[7px] font-bold px-1.5 py-0.5 rounded-full ${w.status==="Active"?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-500"}`}>{w.status}</span>
              <p className="text-[9px] font-bold text-gray-900">₹{w.wage}</p>
              <p className="text-[7px] text-gray-400">per day</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom nav */}
      <div className="bg-white border-t border-gray-100 px-2 py-1.5 flex items-center justify-around flex-shrink-0">
        {[{icon:"📊",label:"Overview"},{icon:"👷",label:"Labour"},{icon:"🧱",label:"Material"},{icon:"💰",label:"Cash"},{icon:"🏗️",label:"Sites"}].map((n,i)=>(
          <div key={n.label} className={`flex flex-col items-center gap-0.5 ${i===1?"":"opacity-40"}`}>
            <span className="text-sm">{n.icon}</span>
            <span className={`text-[6px] font-semibold ${i===1?"text-violet-600":"text-gray-400"}`}>{n.label}</span>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
