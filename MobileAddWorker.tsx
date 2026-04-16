import { ChevronDown, Save, X, Camera } from "lucide-react";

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

const sites = ["Skyline Tower","Bridge Road","Harbor Point","Metro Link"];
const designations = ["Mason","Labour","Helper","Carpenter","Barmender","Supervisor"];

function MRow({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-0.5"><p className="text-[9px] font-medium text-gray-600">{label}</p>{children}</div>;
}
function MInput({ placeholder }: { placeholder: string }) {
  return <input readOnly placeholder={placeholder} className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white placeholder-gray-400" />;
}
function MSelect({ opts, placeholder }: { opts: string[]; placeholder: string }) {
  return (
    <div className="relative">
      <select className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white appearance-none pr-5">
        <option>{placeholder}</option>{opts.map(o=><option key={o}>{o}</option>)}
      </select>
      <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400 pointer-events-none" />
    </div>
  );
}

export function MobileAddWorker() {
  return (
    <Phone>
      <div className="bg-gradient-to-r from-violet-600 to-violet-500 px-3 py-2.5 flex items-center justify-between">
        <div><p className="text-xs font-bold text-white">👥 Add Worker</p><p className="text-[8px] text-violet-100">Register site worker</p></div>
        <button className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center text-white"><X className="w-3 h-3" /></button>
      </div>
      <div className="p-3 space-y-2.5 bg-gray-50">
        {/* Photo */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gray-100 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center flex-shrink-0">
            <Camera className="w-4 h-4 text-gray-300" />
          </div>
          <div><p className="text-[9px] font-semibold text-gray-700">Worker Photo</p><p className="text-[8px] text-gray-400">Optional</p></div>
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            <MRow label="First Name *"><MInput placeholder="Raj" /></MRow>
            <MRow label="Last Name *"><MInput placeholder="Kumar" /></MRow>
          </div>
          <MRow label="Phone"><MInput placeholder="9876543210" /></MRow>
          <div className="grid grid-cols-2 gap-1.5">
            <MRow label="Gender *"><MSelect opts={["Male","Female","Other"]} placeholder="Select" /></MRow>
            <MRow label="Designation *"><MSelect opts={designations} placeholder="Select" /></MRow>
          </div>
          <MRow label="Assigned Site"><MSelect opts={sites} placeholder="Select site" /></MRow>
          <div className="grid grid-cols-2 gap-1.5">
            <MRow label="Wage/Day (₹) *"><MInput placeholder="650" /></MRow>
            <MRow label="Join Date"><input type="date" readOnly className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white" /></MRow>
          </div>
          <MRow label="Address"><MInput placeholder="Village / City, State" /></MRow>
          <div className="grid grid-cols-2 gap-1.5">
            <MRow label="ID Type"><MSelect opts={["Aadhaar","PAN","Voter ID"]} placeholder="Select" /></MRow>
            <MRow label="ID Number"><MInput placeholder="XXXX-XXXX" /></MRow>
          </div>
        </div>

        <div className="flex items-center justify-between bg-emerald-50 rounded-xl px-2.5 py-2">
          <div><p className="text-[9px] font-semibold text-gray-700">Status</p><p className="text-[8px] text-gray-400">Active</p></div>
          <div className="w-8 h-4 bg-emerald-500 rounded-full flex items-center justify-end pr-0.5"><div className="w-3 h-3 bg-white rounded-full shadow" /></div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button className="py-1.5 rounded-xl text-[9px] font-semibold border border-gray-200 text-gray-600 bg-white">Cancel</button>
          <button className="py-1.5 rounded-xl text-[9px] font-bold bg-violet-600 text-white flex items-center justify-center gap-1"><Save className="w-2.5 h-2.5" />Register</button>
        </div>
      </div>
    </Phone>
  );
}
