import { ChevronDown, Save, X, MapPin, FileText } from "lucide-react";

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

const supervisors = ["Arvind K.","Suresh M.","Rajesh P.","Mohan S."];
const engineers = ["Ankit Sharma","Priya Devi","Vijay Singh"];

function MRow({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-0.5"><p className="text-[9px] font-medium text-gray-600">{label}</p>{children}</div>;
}
function MInput({ placeholder, icon: Icon }: { placeholder: string; icon?: React.ComponentType<{className?:string}> }) {
  return (
    <div className="relative">
      {Icon && <Icon className="absolute left-2 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400" />}
      <input readOnly placeholder={placeholder} className={`w-full text-[9px] border border-gray-200 rounded-lg py-1.5 bg-white placeholder-gray-400 ${Icon?"pl-6 pr-2":"px-2"}`} />
    </div>
  );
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

export function MobileAddSite() {
  return (
    <Phone>
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 px-3 py-2.5 flex items-center justify-between">
        <div><p className="text-xs font-bold text-white">🏗️ Add New Site</p><p className="text-[8px] text-emerald-100">Register construction site</p></div>
        <button className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center text-white"><X className="w-3 h-3" /></button>
      </div>
      <div className="p-3 space-y-2.5 bg-gray-50">
        <div className="space-y-2">
          <MRow label="Site Name *"><MInput placeholder="e.g. Skyline Tower Phase 2" /></MRow>
          <MRow label="Address *"><MInput placeholder="Street, Area, City" icon={MapPin} /></MRow>
          <div className="grid grid-cols-2 gap-1.5">
            <MRow label="Start Date *"><input type="date" readOnly className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white" /></MRow>
            <MRow label="End Date"><input type="date" readOnly className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white" /></MRow>
          </div>
          <MRow label="Site Phone"><MInput placeholder="Site contact no." /></MRow>
          <MRow label="Supervisor *"><MSelect opts={supervisors} placeholder="Select supervisor" /></MRow>
          <div>
            <p className="text-[9px] font-medium text-gray-600 mb-0.5">Engineers</p>
            <div className="border border-gray-200 rounded-lg p-1.5 bg-white min-h-8">
              <div className="flex flex-wrap gap-1">
                {engineers.slice(0,2).map(e=>(
                  <span key={e} className="text-[7px] bg-blue-100 text-blue-700 rounded-full px-1.5 py-0.5 font-medium flex items-center gap-0.5">{e}<X className="w-1.5 h-1.5" /></span>
                ))}
                <span className="text-[8px] text-gray-400">+ Add…</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <MRow label="Budget (₹)"><MInput placeholder="e.g. 5000000" /></MRow>
            <MRow label="Contract Type"><MSelect opts={["Labour","Material","Full","Self"]} placeholder="Select" /></MRow>
          </div>
          <div>
            <p className="text-[9px] font-medium text-gray-600 mb-0.5">Documents</p>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-2 flex items-center gap-1.5 bg-white">
              <FileText className="w-4 h-4 text-gray-300 flex-shrink-0" />
              <p className="text-[8px] text-gray-400">Tap to upload files</p>
            </div>
          </div>
          <div>
            <p className="text-[9px] font-medium text-gray-600 mb-0.5">Description</p>
            <textarea readOnly rows={2} placeholder="Brief project notes…" className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white resize-none placeholder-gray-400" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button className="py-1.5 rounded-xl text-[9px] font-semibold border border-gray-200 text-gray-600 bg-white">Cancel</button>
          <button className="py-1.5 rounded-xl text-[9px] font-bold bg-emerald-600 text-white flex items-center justify-center gap-1"><Save className="w-2.5 h-2.5" />Create Site</button>
        </div>
      </div>
    </Phone>
  );
}
