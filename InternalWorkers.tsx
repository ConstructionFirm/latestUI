import { useState } from "react";
import { Plus, Search, MoreHorizontal, ChevronDown, Filter, Download, Phone, MapPin } from "lucide-react";

const workers = [
  { id:1, name:"Raj Kumar", desig:"Mason", gender:"Male", site:"Skyline Tower", wage:650, phone:"9876501001", status:"Active", joined:"10 Jan 2026" },
  { id:2, name:"Priya Devi", desig:"Labour", gender:"Female", site:"Bridge Road", wage:500, phone:"9876501002", status:"Active", joined:"10 Jan 2026" },
  { id:3, name:"Suresh Nair", desig:"Carpenter", gender:"Male", site:"Harbor Point", wage:700, phone:"9876501003", status:"Active", joined:"15 Feb 2026" },
  { id:4, name:"Meena R.", desig:"Helper", gender:"Female", site:"Metro Link", wage:450, phone:"9876501004", status:"Active", joined:"01 Mar 2026" },
  { id:5, name:"Vijay Singh", desig:"Barmender", gender:"Male", site:"Skyline Tower", wage:720, phone:"9876501005", status:"Active", joined:"10 Jan 2026" },
  { id:6, name:"Ankit Sharma", desig:"Mason", gender:"Male", site:"Bridge Road", wage:650, phone:"9876501006", status:"Inactive", joined:"05 Dec 2025" },
  { id:7, name:"Deepa M.", desig:"Labour", gender:"Female", site:"Skyline Tower", wage:500, phone:"9876501007", status:"Active", joined:"20 Jan 2026" },
];

const desigColors: Record<string,string> = {
  Mason:"bg-blue-100 text-blue-700", Labour:"bg-violet-100 text-violet-700",
  Carpenter:"bg-amber-100 text-amber-700", Helper:"bg-gray-100 text-gray-600",
  Barmender:"bg-emerald-100 text-emerald-700",
};
const avatarColors = ["bg-blue-500","bg-violet-500","bg-emerald-500","bg-pink-500","bg-amber-500","bg-cyan-500","bg-rose-500"];

export function InternalWorkers() {
  const [view, setView] = useState<"table"|"cards">("table");
  const [search] = useState("");
  return (
    <div className="h-full bg-gray-50 font-sans text-xs overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-center gap-3 flex-shrink-0">
        <div>
          <p className="text-xs font-bold text-gray-900">👥 Workers</p>
          <p className="text-[9px] text-gray-400">{workers.length} total · {workers.filter(w=>w.status==="Active").length} active</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5 border border-gray-100">
            <Search className="w-3 h-3 text-gray-400 flex-shrink-0" />
            <input readOnly className="bg-transparent text-[10px] text-gray-600 placeholder-gray-400 outline-none w-24" placeholder="Search workers…" />
          </div>
          <button className={`p-1.5 rounded-lg border transition-colors ${view==="table"?"bg-blue-600 border-blue-600 text-white":"border-gray-200 text-gray-500 bg-white"}`} onClick={()=>setView("table")}>
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 16 16"><path d="M0 2h16v3H0zm0 4.5h16v3H0zM0 11h16v3H0z"/></svg>
          </button>
          <button className={`p-1.5 rounded-lg border transition-colors ${view==="cards"?"bg-blue-600 border-blue-600 text-white":"border-gray-200 text-gray-500 bg-white"}`} onClick={()=>setView("cards")}>
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 16 16"><path d="M0 0h7v7H0zm9 0h7v7H9zM0 9h7v7H0zm9 9h7v7H9z"/></svg>
          </button>
          <button className="flex items-center gap-1 text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-500"><Download className="w-2.5 h-2.5"/>Export</button>
          <button className="flex items-center gap-1 text-[9px] bg-violet-600 text-white rounded-lg px-2.5 py-1.5 font-semibold"><Plus className="w-2.5 h-2.5"/>Add Worker</button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-50 px-4 py-1.5 flex items-center gap-2 flex-shrink-0">
        {["All Sites","All Designations","All Status"].map(f=>(
          <div key={f} className="relative">
            <select className="text-[9px] border border-gray-200 rounded-lg pl-2 pr-5 py-1 bg-white appearance-none text-gray-600"><option>{f}</option></select>
            <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400 pointer-events-none" />
          </div>
        ))}
        <div className="ml-auto flex items-center gap-1">
          <span className="text-[9px] text-gray-400">Sort:</span>
          <div className="relative">
            <select className="text-[9px] border border-gray-200 rounded-lg pl-2 pr-5 py-1 bg-white appearance-none text-gray-600"><option>Name A-Z</option><option>Wage High-Low</option><option>Newest</option></select>
            <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-3">
        {view==="table" ? (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[9px] min-w-[520px]">
                <thead>
                  <tr className="bg-gray-50 text-gray-400 text-[8px] uppercase">
                    <th className="px-3 py-2 text-left"><input type="checkbox" className="w-3 h-3" /></th>
                    <th className="px-3 py-2 text-left">Worker</th>
                    <th className="px-3 py-2 text-left">Designation</th>
                    <th className="px-3 py-2 text-left">Site</th>
                    <th className="px-3 py-2 text-left">Gender</th>
                    <th className="px-3 py-2 text-right">Wage/Day</th>
                    <th className="px-3 py-2 text-left">Joined</th>
                    <th className="px-3 py-2 text-center">Status</th>
                    <th className="px-3 py-2 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {workers.map((w,i)=>(
                    <tr key={w.id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-3 py-2"><input type="checkbox" className="w-3 h-3" /></td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-1.5">
                          <div className={`w-6 h-6 ${avatarColors[i%avatarColors.length]} rounded-full flex items-center justify-center text-white text-[7px] font-bold flex-shrink-0`}>
                            {w.name.split(" ").map(n=>n[0]).join("")}
                          </div>
                          <div><p className="font-medium text-gray-800">{w.name}</p><p className="text-gray-400 text-[8px]">{w.phone}</p></div>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <span className={`text-[8px] font-semibold px-1.5 py-0.5 rounded-full ${desigColors[w.desig]??""}`}>{w.desig}</span>
                      </td>
                      <td className="px-3 py-2 text-gray-500">{w.site}</td>
                      <td className="px-3 py-2 text-gray-500">{w.gender}</td>
                      <td className="px-3 py-2 text-right font-semibold text-gray-800">₹{w.wage}</td>
                      <td className="px-3 py-2 text-gray-400">{w.joined}</td>
                      <td className="px-3 py-2 text-center">
                        <span className={`text-[8px] font-semibold px-1.5 py-0.5 rounded-full ${w.status==="Active"?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-500"}`}>{w.status}</span>
                      </td>
                      <td className="px-3 py-2 text-center">
                        <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600"><MoreHorizontal className="w-3.5 h-3.5 mx-auto" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {workers.map((w,i)=>(
              <div key={w.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-3">
                <div className="flex items-start gap-2">
                  <div className={`w-8 h-8 ${avatarColors[i%avatarColors.length]} rounded-xl flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0`}>
                    {w.name.split(" ").map(n=>n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 text-[10px] leading-tight">{w.name}</p>
                    <span className={`text-[7px] font-semibold px-1 py-0.5 rounded-full ${desigColors[w.desig]??""}`}>{w.desig}</span>
                  </div>
                  <span className={`text-[7px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ${w.status==="Active"?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-500"}`}>{w.status}</span>
                </div>
                <div className="mt-2 space-y-1">
                  <div className="flex items-center gap-1 text-[8px] text-gray-500"><MapPin className="w-2.5 h-2.5 flex-shrink-0"/>{w.site}</div>
                  <div className="flex items-center gap-1 text-[8px] text-gray-500"><Phone className="w-2.5 h-2.5 flex-shrink-0"/>{w.phone}</div>
                  <div className="flex items-center justify-between pt-1 border-t border-gray-50">
                    <span className="text-[8px] text-gray-400">Wage/day</span>
                    <span className="text-[9px] font-bold text-gray-900">₹{w.wage}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
