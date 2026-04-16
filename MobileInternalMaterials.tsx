import { useState } from "react";
import { Plus, Search, ArrowDownToLine, ArrowUpFromLine, Package, Filter } from "lucide-react";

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

const entries = [
  { date:"07 Apr", site:"Skyline", type:"IN", material:"Cement (OPC 53)", qty:"200 Bags", amount:76000 },
  { date:"07 Apr", site:"Bridge", type:"IN", material:"Steel Rods (12mm)", qty:"50 Qtl", amount:290000 },
  { date:"06 Apr", site:"Harbor", type:"OUT", material:"Sand (River)", qty:"30 CFT", amount:1350 },
  { date:"06 Apr", site:"Metro", type:"IN", material:"Bricks", qty:"5000 Nos", amount:40000 },
  { date:"05 Apr", site:"Skyline", type:"OUT", material:"Cement (OPC 53)", qty:"80 Bags", amount:30400 },
  { date:"05 Apr", site:"Bridge", type:"IN", material:"Aggregate (20mm)", qty:"15 CUM", amount:18000 },
];

const stock = [
  { name:"Cement (OPC 53)", qty:"120 Bags", pct:60 },
  { name:"Steel Rods", qty:"30 Qtl", pct:30 },
  { name:"Bricks", qty:"3500 Nos", pct:70 },
  { name:"Sand", qty:"45 CFT", pct:45 },
];

export function MobileInternalMaterials() {
  const [tab, setTab] = useState<"ledger"|"stock">("ledger");
  const [typeFilter, setTypeFilter] = useState("All");
  const filtered = typeFilter==="All" ? entries : entries.filter(e=>e.type===typeFilter);
  const inVal = entries.filter(e=>e.type==="IN").reduce((a,e)=>a+e.amount,0);
  const outVal = entries.filter(e=>e.type==="OUT").reduce((a,e)=>a+e.amount,0);

  return (
    <PhoneFrame>
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-2 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-[10px] font-bold text-white">🧱 Materials</p>
          <p className="text-[8px] text-orange-100">Ledger · Apr 2026</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center"><Filter className="w-3 h-3 text-white"/></button>
          <button className="w-6 h-6 bg-white rounded-lg flex items-center justify-center"><Plus className="w-3 h-3 text-orange-500"/></button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-1 px-2.5 py-2 bg-gray-50 flex-shrink-0">
        {[{l:"IN Value",v:`₹${(inVal/100000).toFixed(1)}L`,c:"text-blue-600",bg:"bg-blue-50"},{l:"OUT Value",v:`₹${(outVal/1000).toFixed(1)}K`,c:"text-orange-600",bg:"bg-orange-50"},{l:"Entries",v:entries.length,c:"text-gray-700",bg:"bg-white border border-gray-100"}].map(s=>(
          <div key={s.l} className={`${s.bg} rounded-lg p-1.5 text-center`}>
            <p className={`text-[9px] font-bold ${s.c}`}>{s.v}</p>
            <p className="text-[7px] text-gray-400">{s.l}</p>
          </div>
        ))}
      </div>

      {/* View toggle */}
      <div className="flex gap-1 px-2.5 pb-1.5 flex-shrink-0">
        <button onClick={()=>setTab("ledger")} className={`flex-1 py-1 rounded-lg text-[8px] font-semibold ${tab==="ledger"?"bg-orange-500 text-white":"bg-gray-100 text-gray-500"}`}>Ledger</button>
        <button onClick={()=>setTab("stock")} className={`flex-1 py-1 rounded-lg text-[8px] font-semibold ${tab==="stock"?"bg-orange-500 text-white":"bg-gray-100 text-gray-500"}`}>Stock</button>
      </div>

      {tab==="ledger" ? (
        <>
          {/* Type filter */}
          <div className="flex gap-1 px-2.5 pb-1 flex-shrink-0">
            {["All","IN","OUT"].map(t=>(
              <button key={t} onClick={()=>setTypeFilter(t)} className={`flex-1 py-0.5 rounded-lg text-[8px] font-semibold flex items-center justify-center gap-0.5 ${typeFilter===t?"bg-blue-600 text-white":"bg-gray-100 text-gray-500"}`}>
                {t==="IN"&&<ArrowDownToLine className="w-2 h-2"/>}
                {t==="OUT"&&<ArrowUpFromLine className="w-2 h-2"/>}
                {t}
              </button>
            ))}
          </div>
          {/* Entries */}
          <div className="flex-1 overflow-y-auto px-2.5 pb-2 space-y-1.5">
            {filtered.map((e,i)=>(
              <div key={i} className="bg-white rounded-xl border border-gray-100 px-2.5 py-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-[9px] font-semibold text-gray-800 leading-tight">{e.material}</p>
                    <p className="text-[7px] text-gray-400 mt-0.5">{e.qty} · {e.site} · {e.date}</p>
                  </div>
                  <div className="flex flex-col items-end gap-0.5 ml-2">
                    <span className={`text-[7px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 ${e.type==="IN"?"bg-blue-100 text-blue-700":"bg-orange-100 text-orange-700"}`}>
                      {e.type==="IN"?<ArrowDownToLine className="w-2 h-2"/>:<ArrowUpFromLine className="w-2 h-2"/>}{e.type}
                    </span>
                    <p className="text-[9px] font-bold text-gray-900">₹{(e.amount/1000).toFixed(0)}K</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="flex-1 overflow-y-auto px-2.5 pb-2 space-y-2 mt-1">
          <p className="text-[9px] font-semibold text-gray-600 flex items-center gap-1"><Package className="w-3 h-3"/>Current Stock</p>
          {stock.map((s,i)=>(
            <div key={i} className="bg-white rounded-xl border border-gray-100 p-2.5">
              <div className="flex justify-between items-center mb-1.5">
                <p className="text-[9px] font-semibold text-gray-800">{s.name}</p>
                <p className="text-[8px] text-gray-500">{s.qty}</p>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full"><div className="bg-orange-400 h-1.5 rounded-full" style={{width:`${s.pct}%`}}/></div>
              <div className="flex justify-between mt-0.5">
                <span className="text-[7px] text-gray-400">Level</span>
                <span className="text-[7px] font-bold text-orange-600">{s.pct}%</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom nav */}
      <div className="bg-white border-t border-gray-100 px-2 py-1.5 flex items-center justify-around flex-shrink-0">
        {[{icon:"📊",label:"Overview"},{icon:"👷",label:"Labour"},{icon:"🧱",label:"Material",active:true},{icon:"💰",label:"Cash"},{icon:"🏗️",label:"Sites"}].map(n=>(
          <div key={n.label} className={`flex flex-col items-center gap-0.5 ${n.active?"":"opacity-40"}`}>
            <span className="text-sm">{n.icon}</span>
            <span className={`text-[6px] font-semibold ${n.active?"text-orange-500":"text-gray-400"}`}>{n.label}</span>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
