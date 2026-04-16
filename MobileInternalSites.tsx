import { useState } from "react";
import { Plus, MapPin, Users, ChevronDown, ChevronRight, TrendingUp } from "lucide-react";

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

const sites = [
  { name:"Skyline Tower", addr:"Andheri East", supervisor:"Arvind K.", workers:12, balance:"₹74K", pct:62, labourCost:"₹82K", matCost:"₹2.1L", status:"Active" },
  { name:"Bridge Road", addr:"Worli", supervisor:"Suresh M.", workers:8, balance:"₹39K", pct:45, labourCost:"₹48K", matCost:"₹3.2L", status:"Active" },
  { name:"Harbor Point", addr:"BKC", supervisor:"Rajesh P.", workers:7, balance:"₹21K", pct:30, labourCost:"₹36K", matCost:"₹98K", status:"Active" },
  { name:"Metro Link", addr:"Dadar", supervisor:"Mohan S.", workers:5, balance:"₹18K", pct:15, labourCost:"₹27K", matCost:"₹54K", status:"Active" },
];

const siteColors = ["from-blue-600 to-blue-500","from-violet-600 to-violet-500","from-emerald-600 to-emerald-500","from-amber-600 to-amber-500"];

export function MobileInternalSites() {
  const [expanded, setExpanded] = useState<number|null>(0);
  return (
    <PhoneFrame>
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 px-3 py-2 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-[10px] font-bold text-white">🏗️ Sites</p>
          <p className="text-[8px] text-emerald-100">{sites.length} active sites</p>
        </div>
        <button className="w-6 h-6 bg-white rounded-lg flex items-center justify-center"><Plus className="w-3 h-3 text-emerald-600"/></button>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-1 px-2.5 py-2 bg-gray-50 flex-shrink-0">
        {[{l:"Sites",v:4,c:"text-emerald-600",bg:"bg-emerald-50"},{l:"Workers",v:32,c:"text-blue-600",bg:"bg-blue-50"},{l:"Balance",v:"₹152K",c:"text-gray-700",bg:"bg-white border border-gray-100"}].map(s=>(
          <div key={s.l} className={`${s.bg} rounded-lg p-1.5 text-center`}>
            <p className={`text-xs font-bold ${s.c}`}>{s.v}</p>
            <p className="text-[7px] text-gray-400">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Sites list */}
      <div className="flex-1 overflow-y-auto px-2.5 py-1.5 space-y-2">
        {sites.map((site,i)=>(
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Card header */}
            <button className="w-full text-left p-2.5 flex items-center gap-2" onClick={()=>setExpanded(expanded===i?null:i)}>
              <div className={`w-7 h-7 bg-gradient-to-br ${siteColors[i]} rounded-xl flex items-center justify-center text-sm flex-shrink-0`}>🏗️</div>
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-bold text-gray-900 leading-tight">{site.name}</p>
                <div className="flex items-center gap-0.5">
                  <MapPin className="w-2 h-2 text-gray-400 flex-shrink-0"/>
                  <p className="text-[7px] text-gray-400">{site.addr}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <span className="text-[9px] font-bold text-emerald-600">{site.balance}</span>
                <span className="text-[7px] text-gray-400">balance</span>
              </div>
              <ChevronDown className={`w-3 h-3 text-gray-400 flex-shrink-0 transition-transform ${expanded===i?"-rotate-180":""}`}/>
            </button>

            {/* Progress bar */}
            <div className="px-2.5 pb-2">
              <div className="flex justify-between mb-0.5">
                <span className="text-[7px] text-gray-400">Progress</span>
                <span className="text-[7px] font-bold text-blue-600">{site.pct}%</span>
              </div>
              <div className="h-1 bg-gray-100 rounded-full"><div className={`h-1 bg-gradient-to-r ${siteColors[i]} rounded-full`} style={{width:`${site.pct}%`}}/></div>
            </div>

            {/* Expanded */}
            {expanded===i && (
              <div className="border-t border-gray-50 bg-gray-50 p-2.5 space-y-1.5">
                <div className="flex items-center gap-1 text-[8px] text-gray-600">
                  <span className="text-gray-400">Supervisor:</span>
                  <span className="font-semibold">{site.supervisor}</span>
                </div>
                <div className="flex items-center gap-1 text-[8px] text-gray-600">
                  <Users className="w-2.5 h-2.5 text-gray-400"/>
                  <span className="font-semibold">{site.workers}</span>
                  <span className="text-gray-400">workers assigned</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {[{l:"Labour Cost",v:site.labourCost,c:"text-blue-600",bg:"bg-blue-50"},{l:"Material Cost",v:site.matCost,c:"text-orange-600",bg:"bg-orange-50"}].map(s=>(
                    <div key={s.l} className={`${s.bg} rounded-lg p-1.5 text-center`}>
                      <p className={`text-[9px] font-bold ${s.c}`}>{s.v}</p>
                      <p className="text-[7px] text-gray-400">{s.l}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-1">
                  <button className="py-1 rounded-lg bg-blue-600 text-white text-[7px] font-semibold">Labour</button>
                  <button className="py-1 rounded-lg bg-orange-500 text-white text-[7px] font-semibold">Materials</button>
                  <button className="py-1 rounded-lg bg-emerald-600 text-white text-[7px] font-semibold">Cash</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom nav */}
      <div className="bg-white border-t border-gray-100 px-2 py-1.5 flex items-center justify-around flex-shrink-0">
        {[{icon:"📊",label:"Overview"},{icon:"👷",label:"Labour"},{icon:"🧱",label:"Material"},{icon:"💰",label:"Cash"},{icon:"🏗️",label:"Sites",active:true}].map(n=>(
          <div key={n.label} className={`flex flex-col items-center gap-0.5 ${n.active?"":"opacity-40"}`}>
            <span className="text-sm">{n.icon}</span>
            <span className={`text-[6px] font-semibold ${n.active?"text-emerald-600":"text-gray-400"}`}>{n.label}</span>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
