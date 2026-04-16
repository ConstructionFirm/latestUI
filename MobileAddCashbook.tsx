import { ChevronDown, Save, X, Wallet, ArrowDownToLine } from "lucide-react";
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
const heads = ["Labour Payment","Material Purchase","Petty Expense","Fuel","Equipment Rent","Other"];
const modes = ["Cash","UPI","NEFT","RTGS","Cheque"];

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

export function MobileAddCashbook() {
  const [type, setType] = useState<"sent"|"expense">("sent");
  return (
    <Phone>
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-2.5 flex items-center justify-between">
        <div><p className="text-xs font-bold text-white">💰 Add Cashbook Entry</p><p className="text-[8px] text-emerald-100">Record money or expense</p></div>
        <button className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center text-white"><X className="w-3 h-3" /></button>
      </div>
      <div className="px-3 pt-2 pb-1 border-b border-gray-100 bg-white">
        <div className="grid grid-cols-2 gap-1">
          <button onClick={()=>setType("sent")} className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] font-bold transition-all ${type==="sent"?"bg-emerald-600 text-white":"border border-gray-200 text-gray-500 bg-white"}`}>
            <ArrowDownToLine className="w-2.5 h-2.5" />Money Sent
          </button>
          <button onClick={()=>setType("expense")} className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] font-bold transition-all ${type==="expense"?"bg-red-500 text-white":"border border-gray-200 text-gray-500 bg-white"}`}>
            <Wallet className="w-2.5 h-2.5" />Expense
          </button>
        </div>
      </div>
      <div className="p-3 space-y-2 bg-gray-50">
        <div className="grid grid-cols-2 gap-1.5">
          <MRow label="Date *"><input type="date" readOnly className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white" /></MRow>
          <MRow label="Site *"><MSelect opts={sites} placeholder="Site" /></MRow>
        </div>
        <MRow label="Expense Head *"><MSelect opts={heads} placeholder="Select head" /></MRow>
        {/* Amount hero */}
        <div>
          <p className="text-[9px] font-medium text-gray-600 mb-0.5">Amount (₹) *</p>
          <div className="relative">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-sm font-bold text-emerald-600">₹</span>
            <input type="number" readOnly placeholder="0" className="w-full text-base font-bold border-2 border-gray-200 rounded-xl pl-7 pr-3 py-2 text-gray-800 bg-white placeholder-gray-200" />
          </div>
        </div>
        {/* Payment mode */}
        <div>
          <p className="text-[9px] font-medium text-gray-600 mb-1">Payment Mode *</p>
          <div className="grid grid-cols-3 gap-1">
            {modes.map(m=>(
              <button key={m} className={`py-1 rounded-lg text-[8px] font-medium border transition-all ${m==="UPI"?"border-emerald-500 bg-emerald-50 text-emerald-700":"border-gray-200 text-gray-500 bg-white"}`}>{m}</button>
            ))}
          </div>
        </div>
        <MRow label="Party / Payee"><MInput placeholder="Name or company" /></MRow>
        <MRow label="Transaction Ref."><MInput placeholder="UTR / Cheque no." /></MRow>
        <MRow label="Notes"><textarea readOnly rows={2} placeholder="Brief description…" className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white resize-none placeholder-gray-400" /></MRow>

        {/* Balance preview */}
        <div className="grid grid-cols-3 gap-1 text-center">
          {[{l:"Sent So Far",v:"₹90K",c:"text-blue-600"},{l:"This Entry",v:"₹ new",c:"text-gray-400"},{l:"New Balance",v:"₹ calc",c:"text-emerald-600"}].map(s=>(
            <div key={s.l} className="bg-white rounded-xl py-1.5 border border-gray-100">
              <p className={`text-[9px] font-bold ${s.c}`}>{s.v}</p>
              <p className="text-[7px] text-gray-400">{s.l}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button className="py-1.5 rounded-xl text-[9px] font-semibold border border-gray-200 text-gray-600 bg-white">Cancel</button>
          <button className="py-1.5 rounded-xl text-[9px] font-bold bg-emerald-600 text-white flex items-center justify-center gap-1"><Save className="w-2.5 h-2.5" />Save Entry</button>
        </div>
      </div>
    </Phone>
  );
}
