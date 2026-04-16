import { ChevronDown, Save, X, Send, CheckCircle2 } from "lucide-react";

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
const modes = ["Cash","UPI","NEFT","RTGS","Cheque","IMPS"];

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

const recent = [
  {site:"Skyline Tower",amount:"₹32,500",mode:"UPI",date:"07 Apr"},
  {site:"Bridge Road",amount:"₹18,000",mode:"NEFT",date:"06 Apr"},
  {site:"Metro Link",amount:"₹9,500",mode:"Cash",date:"05 Apr"},
];

export function MobileMoneySent() {
  return (
    <Phone>
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-3 py-2.5 flex items-center justify-between">
        <div><p className="text-xs font-bold text-white flex items-center gap-1"><Send className="w-3 h-3" />Money Sent</p><p className="text-[8px] text-blue-100">Record site transfer</p></div>
        <button className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center text-white"><X className="w-3 h-3" /></button>
      </div>
      <div className="p-3 space-y-2 bg-gray-50">
        {/* Site balances mini */}
        <div className="bg-white rounded-xl border border-gray-100 p-2 space-y-1">
          <p className="text-[8px] font-semibold text-gray-400 uppercase">Site Balances</p>
          {[{s:"Skyline Tower",b:"₹74K",p:82},{s:"Bridge Road",b:"₹39K",p:52},{s:"Harbor",b:"₹21K",p:55}].map(r=>(
            <div key={r.s} className="flex items-center gap-1.5">
              <span className="text-[7px] text-gray-600 w-14 flex-shrink-0">{r.s}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-1"><div className="bg-blue-400 h-1 rounded-full" style={{width:`${r.p}%`}} /></div>
              <span className="text-[7px] font-bold text-emerald-600 w-8 text-right">{r.b}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <MRow label="Date *"><input type="date" readOnly className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white" /></MRow>
          <MRow label="Site *"><MSelect opts={sites} placeholder="Site" /></MRow>
        </div>
        {/* Amount */}
        <div>
          <p className="text-[9px] font-medium text-gray-600 mb-0.5">Amount (₹) *</p>
          <div className="relative">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-base font-bold text-blue-600">₹</span>
            <input type="number" readOnly placeholder="0" className="w-full text-base font-bold border-2 border-gray-200 rounded-xl pl-7 pr-3 py-2 text-gray-900 bg-white placeholder-gray-200" />
          </div>
        </div>
        {/* Payment mode */}
        <div>
          <p className="text-[9px] font-medium text-gray-600 mb-1">Mode *</p>
          <div className="grid grid-cols-3 gap-1">
            {modes.map(m=>(
              <button key={m} className={`py-1 rounded-lg text-[8px] font-medium border ${m==="UPI"?"border-blue-500 bg-blue-50 text-blue-700":"border-gray-200 text-gray-500 bg-white"}`}>{m}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <MRow label="Sent By"><MInput placeholder="Admin name" /></MRow>
          <MRow label="Received By"><MInput placeholder="Supervisor" /></MRow>
        </div>
        <MRow label="Transaction Ref."><MInput placeholder="UTR / Cheque no." /></MRow>
        <MRow label="Notes"><textarea readOnly rows={1} placeholder="Purpose…" className="w-full text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white resize-none placeholder-gray-400" /></MRow>

        {/* Recent */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <p className="text-[8px] font-semibold text-gray-500 px-2.5 pt-2 pb-1">Recent Transfers</p>
          {recent.map((r,i)=>(
            <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 border-t border-gray-50">
              <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" />
              <div className="flex-1 min-w-0"><p className="text-[8px] font-medium text-gray-800">{r.site}</p><p className="text-[7px] text-gray-400">{r.mode} · {r.date}</p></div>
              <p className="text-[9px] font-bold text-gray-900">{r.amount}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button className="py-1.5 rounded-xl text-[9px] font-semibold border border-gray-200 text-gray-600 bg-white">Cancel</button>
          <button className="py-1.5 rounded-xl text-[9px] font-bold bg-blue-600 text-white flex items-center justify-center gap-1"><Send className="w-2.5 h-2.5" />Confirm</button>
        </div>
      </div>
    </Phone>
  );
}
