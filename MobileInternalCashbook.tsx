import { useState } from "react";
import { Plus, Send, Wallet, TrendingUp, TrendingDown, Filter } from "lucide-react";

function PhoneFrame({ children }: { children: React.ReactNode }) {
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

const transactions = [
  { date:"07 Apr", site:"Skyline", type:"Money Sent", head:"Labour Payment", amount:32500, mode:"UPI" },
  { date:"07 Apr", site:"Bridge", type:"Expense", head:"Material Purchase", amount:290000, mode:"NEFT" },
  { date:"06 Apr", site:"Harbor", type:"Expense", head:"Petty Expense", amount:2400, mode:"Cash" },
  { date:"06 Apr", site:"Metro", type:"Money Sent", head:"Labour Payment", amount:18000, mode:"UPI" },
  { date:"05 Apr", site:"Skyline", type:"Expense", head:"Fuel", amount:5800, mode:"Cash" },
  { date:"05 Apr", site:"Bridge", type:"Money Sent", head:"Labour Payment", amount:24000, mode:"NEFT" },
  { date:"04 Apr", site:"Harbor", type:"Expense", head:"Equipment Rent", amount:15000, mode:"RTGS" },
];

const siteBalance = [
  { site:"Skyline", bal:"₹74K", pct:82 },
  { site:"Bridge", bal:"₹39K", pct:52 },
  { site:"Harbor", bal:"₹21K", pct:55 },
  { site:"Metro", bal:"₹18K", pct:60 },
];

const siteColors = ["bg-blue-500","bg-violet-500","bg-emerald-500","bg-amber-500"];

export function MobileInternalCashbook() {
  const [tab, setTab] = useState<"txns"|"balance">("txns");
  const [typeFilter, setTypeFilter] = useState("All");
  const filtered = typeFilter==="All" ? transactions : transactions.filter(t=>t.type===typeFilter);
  const totalSent = transactions.filter(t=>t.type==="Money Sent").reduce((a,t)=>a+t.amount,0);
  const totalExp = transactions.filter(t=>t.type==="Expense").reduce((a,t)=>a+t.amount,0);

  return (
    <PhoneFrame>
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-500 px-3 py-2 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-[10px] font-bold text-white">💰 Cashbook</p>
          <p className="text-[8px] text-emerald-100">All transactions · Apr 2026</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center"><Filter className="w-3 h-3 text-white"/></button>
          <button className="w-6 h-6 bg-white rounded-lg flex items-center justify-center"><Plus className="w-3 h-3 text-emerald-600"/></button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-1 px-2.5 py-2 bg-gray-50 flex-shrink-0">
        {[
          {l:"Sent",v:`₹${(totalSent/100000).toFixed(1)}L`,c:"text-emerald-600",bg:"bg-emerald-50"},
          {l:"Expenses",v:`₹${(totalExp/100000).toFixed(1)}L`,c:"text-red-500",bg:"bg-red-50"},
          {l:"Net",v:`₹${((totalSent-totalExp)/1000).toFixed(0)}K`,c:"text-blue-600",bg:"bg-blue-50"},
        ].map(s=>(
          <div key={s.l} className={`${s.bg} rounded-lg p-1.5 text-center`}>
            <p className={`text-[9px] font-bold ${s.c}`}>{s.v}</p>
            <p className="text-[7px] text-gray-400">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Tab + action row */}
      <div className="px-2.5 pb-1.5 flex-shrink-0 space-y-1.5">
        <div className="flex gap-1">
          <button onClick={()=>setTab("txns")} className={`flex-1 py-1 rounded-lg text-[8px] font-semibold ${tab==="txns"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`}>Transactions</button>
          <button onClick={()=>setTab("balance")} className={`flex-1 py-1 rounded-lg text-[8px] font-semibold ${tab==="balance"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`}>Site Balance</button>
        </div>
        {tab==="txns" && (
          <div className="flex gap-1">
            {["All","Money Sent","Expense"].map(t=>(
              <button key={t} onClick={()=>setTypeFilter(t)} className={`flex-1 py-0.5 rounded-lg text-[7px] font-semibold flex items-center justify-center gap-0.5 ${typeFilter===t?"bg-blue-600 text-white":"bg-gray-100 text-gray-500"}`}>
                {t==="Money Sent"&&<Send className="w-2 h-2"/>}
                {t==="Expense"&&<Wallet className="w-2 h-2"/>}
                {t==="All"?"All":t==="Money Sent"?"Sent":"Exp"}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab==="txns" ? (
        <div className="flex-1 overflow-y-auto px-2.5 pb-2 space-y-1.5">
          {filtered.map((t,i)=>(
            <div key={i} className="bg-white rounded-xl border border-gray-100 px-2.5 py-2">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-semibold text-gray-800 leading-tight">{t.head}</p>
                  <p className="text-[7px] text-gray-400 mt-0.5">{t.site} · {t.mode} · {t.date}</p>
                </div>
                <div className="flex flex-col items-end gap-0.5 ml-2 flex-shrink-0">
                  <span className={`text-[7px] font-bold px-1.5 py-0.5 rounded-full ${t.type==="Money Sent"?"bg-emerald-100 text-emerald-700":"bg-red-100 text-red-600"}`}>
                    {t.type==="Money Sent"?"Sent":"Exp"}
                  </span>
                  <p className="text-[9px] font-bold text-gray-900">
                    {t.amount>=100000?`₹${(t.amount/100000).toFixed(1)}L`:t.amount>=1000?`₹${(t.amount/1000).toFixed(0)}K`:`₹${t.amount}`}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-2.5 pb-2 space-y-2 mt-1">
          <p className="text-[9px] font-semibold text-gray-600">Site-wise Balance</p>
          {siteBalance.map((s,i)=>(
            <div key={i} className="bg-white rounded-xl border border-gray-100 p-2.5">
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${siteColors[i]}`}/>
                  <p className="text-[9px] font-semibold text-gray-800">{s.site}</p>
                </div>
                <p className="text-[9px] font-bold text-emerald-600">{s.bal}</p>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full"><div className={`h-1.5 ${siteColors[i]} rounded-full opacity-70`} style={{width:`${s.pct}%`}}/></div>
              <div className="flex justify-between mt-0.5">
                <span className="text-[7px] text-gray-400">Utilisation</span>
                <span className="text-[7px] font-bold text-gray-600">{s.pct}%</span>
              </div>
            </div>
          ))}
          {/* Quick actions */}
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            <button className="py-1.5 rounded-xl text-[8px] font-bold bg-blue-600 text-white flex items-center justify-center gap-1"><Send className="w-2.5 h-2.5"/>Money Sent</button>
            <button className="py-1.5 rounded-xl text-[8px] font-bold bg-red-500 text-white flex items-center justify-center gap-1"><Plus className="w-2.5 h-2.5"/>Add Expense</button>
          </div>
        </div>
      )}

      {/* Bottom nav */}
      <div className="bg-white border-t border-gray-100 px-2 py-1.5 flex items-center justify-around flex-shrink-0">
        {[{icon:"📊",label:"Overview"},{icon:"👷",label:"Labour"},{icon:"🧱",label:"Material"},{icon:"💰",label:"Cash",active:true},{icon:"🏗️",label:"Sites"}].map(n=>(
          <div key={n.label} className={`flex flex-col items-center gap-0.5 ${n.active?"":"opacity-40"}`}>
            <span className="text-sm">{n.icon}</span>
            <span className={`text-[6px] font-semibold ${n.active?"text-emerald-600":"text-gray-400"}`}>{n.label}</span>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
