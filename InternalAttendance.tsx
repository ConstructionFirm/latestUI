import { useState } from "react";
import { Plus, Download, Search, ChevronDown, MoreHorizontal, CheckCircle2, XCircle, Clock, Calendar, Filter } from "lucide-react";

const workers = [
  { id:1, name:"Raj Kumar", desig:"Mason", site:"Skyline Tower", status:"Present", hrs:8, wage:650, pay:650, date:"07 Apr" },
  { id:2, name:"Priya Devi", desig:"Labour", site:"Bridge Road", status:"Half Day", hrs:4, wage:500, pay:250, date:"07 Apr" },
  { id:3, name:"Suresh Nair", desig:"Carpenter", site:"Harbor Point", status:"Present", hrs:8, wage:700, pay:700, date:"07 Apr" },
  { id:4, name:"Meena R.", desig:"Helper", site:"Metro Link", status:"Absent", hrs:0, wage:450, pay:0, date:"07 Apr" },
  { id:5, name:"Vijay Singh", desig:"Barmender", site:"Skyline Tower", status:"Present", hrs:8, wage:720, pay:720, date:"07 Apr" },
  { id:6, name:"Ankit Sharma", desig:"Mason", site:"Bridge Road", status:"Present", hrs:8, wage:650, pay:650, date:"07 Apr" },
  { id:7, name:"Deepa M.", desig:"Labour", site:"Skyline Tower", status:"Leave", hrs:0, wage:500, pay:0, date:"07 Apr" },
  { id:8, name:"Ravi P.", desig:"Helper", site:"Harbor Point", status:"Present", hrs:8, wage:480, pay:480, date:"07 Apr" },
];

const statusCfg: Record<string,{color:string;bg:string;icon:React.ReactNode}> = {
  Present: {color:"text-emerald-700",bg:"bg-emerald-100",icon:<CheckCircle2 className="w-3 h-3"/>},
  "Half Day": {color:"text-amber-700",bg:"bg-amber-100",icon:<Clock className="w-3 h-3"/>},
  Absent: {color:"text-red-700",bg:"bg-red-100",icon:<XCircle className="w-3 h-3"/>},
  Leave: {color:"text-gray-600",bg:"bg-gray-100",icon:<Calendar className="w-3 h-3"/>},
};

export function InternalAttendance() {
  const [filter, setFilter] = useState("All");
  const filtered = filter==="All" ? workers : workers.filter(w=>w.status===filter);
  const totalPay = workers.reduce((a,w)=>a+w.pay,0);
  const present = workers.filter(w=>w.status==="Present").length;
  const half = workers.filter(w=>w.status==="Half Day").length;
  const absent = workers.filter(w=>w.status==="Absent").length;

  return (
    <div className="h-full bg-gray-50 font-sans text-xs overflow-hidden flex flex-col">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-center gap-3 flex-shrink-0">
        <div>
          <p className="text-xs font-bold text-gray-900">👷 Daily Attendance</p>
          <p className="text-[9px] text-gray-400">07 Apr 2026 · All Sites</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5 border border-gray-100">
            <Search className="w-3 h-3 text-gray-400 flex-shrink-0" />
            <input readOnly className="bg-transparent text-[10px] text-gray-600 placeholder-gray-400 outline-none w-24" placeholder="Search worker…" />
          </div>
          <button className="flex items-center gap-1 text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-500 hover:bg-gray-50">
            <Download className="w-2.5 h-2.5" />Export
          </button>
          <button className="flex items-center gap-1 text-[9px] bg-blue-600 text-white rounded-lg px-2.5 py-1.5 font-semibold">
            <Plus className="w-2.5 h-2.5" />Add Attendance
          </button>
        </div>
      </div>

      {/* Filters row */}
      <div className="bg-white border-b border-gray-50 px-4 py-1.5 flex items-center gap-2 flex-shrink-0">
        {["All","All Sites","All Designations"].map(f=>(
          <div key={f} className="relative">
            <select className="text-[9px] border border-gray-200 rounded-lg pl-2 pr-5 py-1 bg-white appearance-none text-gray-600">
              <option>{f}</option>
            </select>
            <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400 pointer-events-none" />
          </div>
        ))}
        <div className="ml-auto flex gap-1">
          {["All","Present","Half Day","Absent","Leave"].map(s=>(
            <button key={s} onClick={()=>setFilter(s)}
              className={`text-[9px] px-2 py-1 rounded-lg font-medium transition-colors ${filter===s?"bg-blue-600 text-white":"border border-gray-200 text-gray-500 bg-white hover:bg-gray-50"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-3 space-y-2">
        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-2">
          {[
            {label:"Present",val:present,color:"text-emerald-600",bg:"bg-emerald-50"},
            {label:"Half Day",val:half,color:"text-amber-600",bg:"bg-amber-50"},
            {label:"Absent",val:absent,color:"text-red-600",bg:"bg-red-50"},
            {label:"Total Pay",val:`₹${totalPay.toLocaleString()}`,color:"text-blue-600",bg:"bg-blue-50"},
          ].map(s=>(
            <div key={s.label} className={`${s.bg} rounded-xl p-2.5 text-center`}>
              <p className={`text-sm font-bold ${s.color}`}>{s.val}</p>
              <p className="text-[9px] text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 border-b border-gray-50">
            <p className="text-[10px] font-semibold text-gray-700">Attendance Records</p>
            <span className="text-[9px] text-gray-400">{filtered.length} records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[9px] min-w-[520px]">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-[8px] uppercase tracking-wide">
                  <th className="px-3 py-2 text-left"><input type="checkbox" className="w-3 h-3" /></th>
                  <th className="px-3 py-2 text-left">Worker</th>
                  <th className="px-3 py-2 text-left">Designation</th>
                  <th className="px-3 py-2 text-left">Site</th>
                  <th className="px-3 py-2 text-center">Status</th>
                  <th className="px-3 py-2 text-right">Hours</th>
                  <th className="px-3 py-2 text-right">Wage</th>
                  <th className="px-3 py-2 text-right">Pay (₹)</th>
                  <th className="px-3 py-2 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(r=>{
                  const cfg = statusCfg[r.status];
                  return (
                    <tr key={r.id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-3 py-2"><input type="checkbox" className="w-3 h-3" /></td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-[8px] font-bold flex-shrink-0">
                            {r.name.split(" ").map(n=>n[0]).join("")}
                          </div>
                          <span className="font-medium text-gray-800">{r.name}</span>
                        </div>
                      </td>
                      <td className="px-3 py-2 text-gray-500">{r.desig}</td>
                      <td className="px-3 py-2 text-gray-500">{r.site}</td>
                      <td className="px-3 py-2">
                        <span className={`flex items-center justify-center gap-0.5 ${cfg.bg} ${cfg.color} rounded-full px-1.5 py-0.5 font-semibold text-[8px] w-fit mx-auto`}>
                          {cfg.icon}{r.status}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right text-gray-600">{r.hrs}</td>
                      <td className="px-3 py-2 text-right text-gray-500">₹{r.wage}</td>
                      <td className="px-3 py-2 text-right font-bold text-gray-900">₹{r.pay}</td>
                      <td className="px-3 py-2 text-center">
                        <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600"><MoreHorizontal className="w-3.5 h-3.5 mx-auto" /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-blue-50">
                  <td className="px-3 py-2 font-bold text-blue-700 text-[9px]" colSpan={7}>Total Pay (Filtered)</td>
                  <td className="px-3 py-2 text-right font-bold text-blue-700">₹{filtered.reduce((a,w)=>a+w.pay,0).toLocaleString()}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Labour split chart placeholder */}
        <div className="bg-white rounded-xl border border-gray-100 p-3 shadow-sm">
          <p className="text-[10px] font-semibold text-gray-700 mb-2">📊 Site Labour Split</p>
          <div className="flex items-end gap-2 h-16">
            {[{s:"Skyline",v:3,c:"bg-blue-500"},{s:"Bridge",v:2,c:"bg-violet-500"},{s:"Harbor",v:2,c:"bg-emerald-500"},{s:"Metro",v:1,c:"bg-amber-500"}].map(d=>(
              <div key={d.s} className="flex flex-col items-center gap-1 flex-1">
                <div className={`w-full ${d.c} rounded-t-md`} style={{height:`${(d.v/3)*100}%`}} />
                <span className="text-[8px] text-gray-400">{d.s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
