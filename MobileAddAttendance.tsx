import { useState } from "react";
import { X, Calendar, Clock, ChevronDown, Save } from "lucide-react";

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-300 flex items-center justify-center">
      <div className="relative rounded-[2rem] border-[5px] border-gray-800 bg-gray-800 shadow-2xl overflow-hidden w-56">
        <div className="absolute -left-[5px] top-14 w-[4px] h-6 bg-gray-700 rounded-l-sm" />
        <div className="absolute -left-[5px] top-24 w-[4px] h-9 bg-gray-700 rounded-l-sm" />
        <div className="absolute -right-[5px] top-18 w-[4px] h-12 bg-gray-700 rounded-r-sm" />
        <div className="flex flex-col rounded-[1.7rem] overflow-hidden bg-white">
          <div className="bg-white px-3 pt-1.5 pb-0.5 flex items-center justify-between relative flex-shrink-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-3 bg-gray-800 rounded-b-xl" />
            <span className="text-[7px] font-bold text-gray-800 z-10">9:41</span>
            <div className="flex items-center gap-0.5 z-10">
              <div className="flex items-end gap-px h-1.5">{[1,2,3,4].map(h=><div key={h} className="w-px bg-gray-800" style={{height:`${h*25}%`}} />)}</div>
              <div className="w-3 h-1.5 border border-gray-800 rounded-sm overflow-hidden ml-0.5"><div className="bg-gray-800 w-4/5 h-full" /></div>
            </div>
          </div>
          <div className="overflow-y-auto" style={{maxHeight:442}}>{children}</div>
        </div>
      </div>
    </div>
  );
}

const workers = ["Raj Kumar","Priya Devi","Suresh Nair","Meena R.","Vijay Singh"];
const sites = ["Skyline Tower","Bridge Road","Harbor Point","Metro Link"];
const statuses = ["Present","Half Day","Absent","Leave"];
const statusColors: Record<string,string> = { Present:"bg-emerald-500", "Half Day":"bg-amber-500", Absent:"bg-red-500", Leave:"bg-gray-400" };

export function MobileAddAttendance() {
  const [status, setStatus] = useState("Present");
  return (
    <Phone>
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-3 py-2.5 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-xs font-bold text-white">👷 Add Attendance</p>
          <p className="text-[8px] text-blue-100">Mark worker for today</p>
        </div>
        <button className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center text-white"><X className="w-3 h-3" /></button>
      </div>
      <div className="p-3 space-y-2.5 bg-gray-50 min-h-full">
        <div>
          <p className="text-[9px] font-semibold text-gray-500 mb-1.5">Status *</p>
          <div className="grid grid-cols-2 gap-1">
            {statuses.map(s=>(
              <button key={s} onClick={()=>setStatus(s)}
                className={`py-1.5 rounded-lg text-[9px] font-bold border-2 transition-all ${status===s?`border-transparent text-white ${statusColors[s]}`:"border-gray-200 text-gray-500 bg-white"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div>
            <p className="text-[9px] font-medium text-gray-600 mb-1">Worker *</p>
            <div className="relative">
              <select className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white appearance-none pr-6">
                <option>Select worker</option>
                {workers.map(w=><option key={w}>{w}</option>)}
              </select>
              <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div>
            <p className="text-[9px] font-medium text-gray-600 mb-1">Site *</p>
            <div className="relative">
              <select className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white appearance-none pr-6">
                <option>Select site</option>
                {sites.map(s=><option key={s}>{s}</option>)}
              </select>
              <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <p className="text-[9px] font-medium text-gray-600 mb-1">Date *</p>
              <input type="date" readOnly className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white" />
            </div>
            <div>
              <p className="text-[9px] font-medium text-gray-600 mb-1">Hours</p>
              <input type="number" placeholder="8" readOnly className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white placeholder-gray-400" />
            </div>
          </div>
          <div>
            <p className="text-[9px] font-medium text-gray-600 mb-1">Remarks</p>
            <textarea readOnly rows={2} placeholder="Optional notes…" className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white resize-none placeholder-gray-400" />
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl p-2 flex items-center justify-between">
          <span className="text-[9px] text-blue-600 font-semibold">Calculated Pay</span>
          <span className="text-xs font-bold text-blue-700">₹ — auto</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button className="py-1.5 rounded-xl text-[9px] font-semibold border border-gray-200 text-gray-600 bg-white">Cancel</button>
          <button className="py-1.5 rounded-xl text-[9px] font-bold bg-blue-600 text-white flex items-center justify-center gap-1"><Save className="w-2.5 h-2.5" />Save</button>
        </div>
      </div>
    </Phone>
  );
}
