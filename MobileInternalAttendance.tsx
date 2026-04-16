import { useState } from "react";
import { Plus, Search, CheckCircle2, XCircle, Clock, Calendar, ChevronDown, Filter, Download } from "lucide-react";

function Phone({ children }: { children: React.ReactNode }) {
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
  { name:"Raj Kumar", desig:"Mason", status:"Present", pay:650 },
  { name:"Priya Devi", desig:"Labour", status:"Half Day", pay:250 },
  { name:"Suresh Nair", desig:"Carpenter", status:"Present", pay:700 },
  { name:"Meena R.", desig:"Helper", status:"Absent", pay:0 },
  { name:"Vijay Singh", desig:"Barmender", status:"Present", pay:720 },
  { name:"Ankit Sharma", desig:"Mason", status:"Present", pay:650 },
  { name:"Deepa M.", desig:"Labour", status:"Leave", pay:0 },
];

const statusCfg: Record<string,{color:string;bg:string;dot:string}> = {
  Present:{color:"text-emerald-700",bg:"bg-emerald-100",dot:"bg-emerald-500"},
  "Half Day":{color:"text-amber-700",bg:"bg-amber-100",dot:"bg-amber-500"},
  Absent:{color:"text-red-700",bg:"bg-red-100",dot:"bg-red-500"},
  Leave:{color:"text-gray-600",bg:"bg-gray-100",dot:"bg-gray-400"},
};

const desigColors: Record<string,string> = {
  Mason:"text-blue-600",Labour:"text-violet-600",Carpenter:"text-amber-600",
  Helper:"text-gray-500",Barmender:"text-emerald-600",
};

export function MobileInternalAttendance() {
  const [filter, setFilter] = useState("All");
  const filtered = filter==="All" ? workers : workers.filter(w=>w.status===filter);
  const present = workers.filter(w=>w.status==="Present").length;
  const absent = workers.filter(w=>w.status==="Absent").length;
  const half = workers.filter(w=>w.status==="Half Day").length;
  const totalPay = filtered.reduce((a,w)=>a+w.pay,0);

  return (
    <Phone>
      {/* App header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-3 py-2 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-[10px] font-bold text-white">👷 Attendance</p>
          <p className="text-[8px] text-blue-100">07 Apr 2026 · All Sites</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center"><Filter className="w-3 h-3 text-white"/></button>
          <button className="w-6 h-6 bg-white rounded-lg flex items-center justify-center"><Plus className="w-3 h-3 text-blue-600"/></button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-1 px-2.5 py-2 bg-gray-50 flex-shrink-0">
        {[{l:"Present",v:present,c:"text-emerald-600",bg:"bg-emerald-50"},{l:"Half",v:half,c:"text-amber-600",bg:"bg-amber-50"},{l:"Absent",v:absent,c:"text-red-600",bg:"bg-red-50"},{l:"Pay",v:"₹3K",c:"text-blue-600",bg:"bg-blue-50"}].map(s=>(
          <div key={s.l} className={`${s.bg} rounded-lg p-1.5 text-center`}>
            <p className={`text-xs font-bold ${s.c}`}>{s.v}</p>
            <p className="text-[7px] text-gray-400">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Filter chips */}
      <div className="flex gap-1 px-2.5 py-1.5 overflow-x-auto flex-shrink-0 border-b border-gray-100">
        {["All","Present","Half Day","Absent","Leave"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            className={`text-[8px] px-2 py-1 rounded-full font-semibold whitespace-nowrap flex-shrink-0 transition-all ${filter===f?"bg-blue-600 text-white":"bg-gray-100 text-gray-500"}`}>
            {f}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="px-2.5 py-1.5 flex-shrink-0 border-b border-gray-50">
        <div className="flex items-center gap-1.5 bg-gray-100 rounded-xl px-2.5 py-1.5">
          <Search className="w-3 h-3 text-gray-400 flex-shrink-0"/>
          <span className="text-[9px] text-gray-400">Search worker…</span>
        </div>
      </div>

      {/* Worker list */}
      <div className="flex-1 overflow-y-auto px-2.5 py-1.5 space-y-1.5">
        {filtered.map((w,i)=>{
          const cfg = statusCfg[w.status];
          return (
            <div key={i} className="bg-white rounded-xl border border-gray-100 px-2.5 py-2 flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-[8px] font-bold flex-shrink-0">
                {w.name.split(" ").map(n=>n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-semibold text-gray-800 leading-tight">{w.name}</p>
                <p className={`text-[8px] font-medium ${desigColors[w.desig]??""}`}>{w.desig}</p>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <span className={`text-[7px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 ${cfg.bg} ${cfg.color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}/>
                  {w.status}
                </span>
                <span className="text-[8px] font-bold text-gray-900">₹{w.pay}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total footer */}
      <div className="bg-blue-600 px-3 py-2 flex items-center justify-between flex-shrink-0">
        <span className="text-[9px] font-semibold text-blue-100">{filtered.length} workers</span>
        <span className="text-xs font-bold text-white">₹{totalPay.toLocaleString()} total</span>
      </div>

      {/* Bottom nav */}
      <div className="bg-white border-t border-gray-100 px-2 py-1.5 flex items-center justify-around flex-shrink-0">
        {[{icon:"📊",label:"Overview"},{icon:"👷",label:"Labour",active:true},{icon:"🧱",label:"Material"},{icon:"💰",label:"Cash"},{icon:"🏗️",label:"Sites"}].map(n=>(
          <div key={n.label} className={`flex flex-col items-center gap-0.5 ${n.active?"":"opacity-40"}`}>
            <span className="text-sm">{n.icon}</span>
            <span className={`text-[6px] font-semibold ${n.active?"text-blue-600":"text-gray-400"}`}>{n.label}</span>
          </div>
        ))}
      </div>
    </Phone>
  );
}
