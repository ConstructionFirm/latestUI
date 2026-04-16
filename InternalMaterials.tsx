import { useState } from "react";
import { Plus, Search, MoreHorizontal, ChevronDown, Download, ArrowDownToLine, ArrowUpFromLine, Package } from "lucide-react";

const entries = [
  { id:1, date:"07 Apr", site:"Skyline Tower", type:"IN", material:"Cement (OPC 53)", qty:200, unit:"Bags", rate:380, amount:76000, party:"Shree Cement" },
  { id:2, date:"07 Apr", site:"Bridge Road", type:"IN", material:"Steel Rods (12mm)", qty:50, unit:"Qtl", rate:5800, amount:290000, party:"JSW Steel" },
  { id:3, date:"06 Apr", site:"Harbor Point", type:"OUT", material:"Sand (River)", qty:30, unit:"CFT", rate:45, amount:1350, party:"Used on site" },
  { id:4, date:"06 Apr", site:"Metro Link", type:"IN", material:"Bricks", qty:5000, unit:"Nos", rate:8, amount:40000, party:"Local Supplier" },
  { id:5, date:"05 Apr", site:"Skyline Tower", type:"OUT", material:"Cement (OPC 53)", qty:80, unit:"Bags", rate:380, amount:30400, party:"Used on site" },
  { id:6, date:"05 Apr", site:"Bridge Road", type:"IN", material:"Aggregate (20mm)", qty:15, unit:"CUM", rate:1200, amount:18000, party:"Stone Crusher" },
  { id:7, date:"04 Apr", site:"Harbor Point", type:"IN", material:"Plywood (18mm)", qty:50, unit:"Nos", rate:850, amount:42500, party:"Timber Depot" },
];

const stock = [
  { name:"Cement (OPC 53)", qty:"120 Bags", pct:60 },
  { name:"Steel Rods (12mm)", qty:"30 Qtl", pct:30 },
  { name:"Bricks", qty:"3500 Nos", pct:70 },
  { name:"Sand (River)", qty:"45 CFT", pct:45 },
  { name:"Aggregate (20mm)", qty:"8 CUM", pct:53 },
];

export function InternalMaterials() {
  const [typeFilter, setTypeFilter] = useState("All");
  const filtered = typeFilter==="All" ? entries : entries.filter(e=>e.type===typeFilter);
  const inVal = entries.filter(e=>e.type==="IN").reduce((a,e)=>a+e.amount,0);
  const outVal = entries.filter(e=>e.type==="OUT").reduce((a,e)=>a+e.amount,0);

  return (
    <div className="h-full bg-gray-50 font-sans text-xs overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-center gap-3 flex-shrink-0">
        <div><p className="text-xs font-bold text-gray-900">🧱 Material Ledger</p><p className="text-[9px] text-gray-400">All entries · Apr 2026</p></div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5 border border-gray-100">
            <Search className="w-3 h-3 text-gray-400 flex-shrink-0" />
            <input readOnly className="bg-transparent text-[10px] text-gray-600 placeholder-gray-400 outline-none w-24" placeholder="Search material…" />
          </div>
          <button className="flex items-center gap-1 text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-500"><Download className="w-2.5 h-2.5"/>Export</button>
          <button className="flex items-center gap-1 text-[9px] bg-orange-500 text-white rounded-lg px-2.5 py-1.5 font-semibold"><Plus className="w-2.5 h-2.5"/>Add Entry</button>
        </div>
      </div>

      {/* Summary bar */}
      <div className="bg-white border-b border-gray-50 px-4 py-1.5 flex items-center gap-3 flex-shrink-0">
        {[{label:"IN Value",val:`₹${(inVal/100000).toFixed(1)}L`,c:"text-blue-600"},{label:"OUT Value",val:`₹${(outVal/1000).toFixed(1)}K`,c:"text-orange-600"},{label:"IN Entries",val:entries.filter(e=>e.type==="IN").length,c:"text-emerald-600"},{label:"OUT Entries",val:entries.filter(e=>e.type==="OUT").length,c:"text-red-600"}].map(s=>(
          <div key={s.label} className="flex items-center gap-1.5">
            <span className={`text-sm font-bold ${s.c}`}>{s.val}</span>
            <span className="text-[8px] text-gray-400">{s.label}</span>
            <div className="w-px h-4 bg-gray-100 ml-1.5 last:hidden" />
          </div>
        ))}
        <div className="ml-auto flex gap-1">
          {["All","IN","OUT"].map(t=>(
            <button key={t} onClick={()=>setTypeFilter(t)}
              className={`text-[9px] px-2 py-1 rounded-lg font-medium flex items-center gap-0.5 ${typeFilter===t?"bg-blue-600 text-white":"border border-gray-200 text-gray-500 bg-white"}`}>
              {t==="IN"&&<ArrowDownToLine className="w-2 h-2"/>}
              {t==="OUT"&&<ArrowUpFromLine className="w-2 h-2"/>}
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-3 space-y-2">
        {/* Filters */}
        <div className="flex items-center gap-2">
          {["All Sites","All Materials"].map(f=>(
            <div key={f} className="relative">
              <select className="text-[9px] border border-gray-200 rounded-lg pl-2 pr-5 py-1 bg-white appearance-none text-gray-600"><option>{f}</option></select>
              <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Ledger table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[9px] min-w-[500px]">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-[8px] uppercase">
                  <th className="px-3 py-2 text-left">Date</th>
                  <th className="px-3 py-2 text-left">Material</th>
                  <th className="px-3 py-2 text-left">Site</th>
                  <th className="px-3 py-2 text-center">Type</th>
                  <th className="px-3 py-2 text-right">Qty</th>
                  <th className="px-3 py-2 text-right">Rate (₹)</th>
                  <th className="px-3 py-2 text-right">Amount</th>
                  <th className="px-3 py-2 text-left">Party</th>
                  <th className="px-3 py-2 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(r=>(
                  <tr key={r.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-3 py-2 text-gray-400">{r.date}</td>
                    <td className="px-3 py-2 font-medium text-gray-800">{r.material}</td>
                    <td className="px-3 py-2 text-gray-500">{r.site}</td>
                    <td className="px-3 py-2 text-center">
                      <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 w-fit mx-auto ${r.type==="IN"?"bg-blue-100 text-blue-700":"bg-orange-100 text-orange-700"}`}>
                        {r.type==="IN"?<ArrowDownToLine className="w-2 h-2"/>:<ArrowUpFromLine className="w-2 h-2"/>}{r.type}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-right text-gray-600">{r.qty} {r.unit}</td>
                    <td className="px-3 py-2 text-right text-gray-500">₹{r.rate}</td>
                    <td className="px-3 py-2 text-right font-bold text-gray-900">₹{r.amount.toLocaleString()}</td>
                    <td className="px-3 py-2 text-gray-400 truncate max-w-16">{r.party}</td>
                    <td className="px-3 py-2 text-center"><button className="opacity-0 group-hover:opacity-100 text-gray-400"><MoreHorizontal className="w-3.5 h-3.5 mx-auto"/></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stock levels */}
        <div className="bg-white rounded-xl border border-gray-100 p-3 shadow-sm">
          <p className="text-[10px] font-semibold text-gray-700 mb-2">📦 Current Stock Levels</p>
          <div className="space-y-2">
            {stock.map(s=>(
              <div key={s.name} className="flex items-center gap-2">
                <Package className="w-3 h-3 text-gray-400 flex-shrink-0" />
                <span className="text-[9px] text-gray-600 w-32 flex-shrink-0 truncate">{s.name}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-1.5"><div className="bg-orange-400 h-1.5 rounded-full transition-all" style={{width:`${s.pct}%`}}/></div>
                <span className="text-[8px] text-gray-400 w-16 text-right flex-shrink-0">{s.qty}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
