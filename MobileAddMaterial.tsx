import { ChevronDown, Save, X, ArrowDownToLine, ArrowUpFromLine, ScanBarcode } from "lucide-react";
import { useState } from "react";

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
const materials = ["Cement (OPC 53)","Steel Rods (12mm)","Sand (River)","Bricks","Aggregate (20mm)","Plywood","TMT Bars"];
const units = ["Bags","Qtl","CFT","CUM","Nos","Kg","Tons","Sq.Ft"];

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

export function MobileAddMaterial() {
  const [type, setType] = useState<"IN"|"OUT">("IN");
  return (
    <Phone>
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-2.5 flex items-center justify-between">
        <div><p className="text-xs font-bold text-white">🧱 Material Entry</p><p className="text-[8px] text-orange-100">Record IN or OUT</p></div>
        <button className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center text-white"><X className="w-3 h-3" /></button>
      </div>
      {/* IN / OUT toggle */}
      <div className="px-3 pt-2 pb-1 border-b border-gray-100 bg-white">
        <div className="grid grid-cols-2 gap-1">
          <button onClick={()=>setType("IN")} className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] font-bold transition-all ${type==="IN"?"bg-blue-600 text-white":"border border-gray-200 text-gray-500 bg-white"}`}>
            <ArrowDownToLine className="w-2.5 h-2.5" />IN
          </button>
          <button onClick={()=>setType("OUT")} className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] font-bold transition-all ${type==="OUT"?"bg-orange-500 text-white":"border border-gray-200 text-gray-500 bg-white"}`}>
            <ArrowUpFromLine className="w-2.5 h-2.5" />OUT
          </button>
        </div>
      </div>
      <div className="p-3 space-y-2 bg-gray-50">
        <div className="grid grid-cols-2 gap-1.5">
          <MRow label="Date *"><input type="date" readOnly className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white" /></MRow>
          <MRow label="Site *"><MSelect opts={sites} placeholder="Site" /></MRow>
        </div>
        <MRow label="Material *"><MSelect opts={materials} placeholder="Select material" /></MRow>
        <div className="grid grid-cols-3 gap-1">
          <div className="col-span-1"><p className="text-[9px] font-medium text-gray-600 mb-0.5">Qty *</p><MInput placeholder="200" /></div>
          <div className="col-span-1"><p className="text-[9px] font-medium text-gray-600 mb-0.5">Unit *</p><MSelect opts={units} placeholder="Unit" /></div>
          <div className="col-span-1"><p className="text-[9px] font-medium text-gray-600 mb-0.5">Rate (₹)</p><MInput placeholder="380" /></div>
        </div>
        <div className="bg-orange-50 rounded-xl px-2.5 py-2 flex items-center justify-between">
          <span className="text-[8px] text-orange-500 font-semibold">Amount</span>
          <span className="text-xs font-bold text-orange-700">₹ auto</span>
        </div>
        <MRow label="Party / Supplier"><MInput placeholder="e.g. Shree Cement" /></MRow>
        <div className="grid grid-cols-2 gap-1.5">
          <MRow label="Invoice No."><MInput placeholder="INV-009" /></MRow>
          <MRow label="Vehicle No."><MInput placeholder="MH-04-XX" /></MRow>
        </div>
        <MRow label="Remarks"><textarea readOnly rows={2} placeholder="Notes…" className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white resize-none placeholder-gray-400" /></MRow>
        <div className="border-2 border-dashed border-gray-200 rounded-xl p-2 flex items-center gap-1.5 bg-white">
          <ScanBarcode className="w-4 h-4 text-gray-300 flex-shrink-0" />
          <p className="text-[8px] text-gray-400">Upload bill / challan photo</p>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button className="py-1.5 rounded-xl text-[9px] font-semibold border border-gray-200 text-gray-600 bg-white">Cancel</button>
          <button className="py-1.5 rounded-xl text-[9px] font-bold bg-orange-500 text-white flex items-center justify-center gap-1"><Save className="w-2.5 h-2.5" />Save Entry</button>
        </div>
      </div>
    </Phone>
  );
}
