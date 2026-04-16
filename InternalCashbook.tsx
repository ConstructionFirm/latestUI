import { useState } from "react";
import { Plus, Search, MoreHorizontal, ChevronDown, Download, Send, Wallet, TrendingDown, TrendingUp } from "lucide-react";

const transactions = [
  { id:1, date:"07 Apr", site:"Skyline Tower", type:"Money Sent", head:"Labour Payment", amount:32500, mode:"UPI", party:"Raj Kumar", notes:"Weekly wages" },
  { id:2, date:"07 Apr", site:"Bridge Road", type:"Expense", head:"Material Purchase", amount:290000, mode:"NEFT", party:"JSW Steel", notes:"Steel rods" },
  { id:3, date:"06 Apr", site:"Harbor Point", type:"Expense", head:"Petty Expense", amount:2400, mode:"Cash", party:"Petty cash", notes:"Transport" },
  { id:4, date:"06 Apr", site:"Metro Link", type:"Money Sent", head:"Labour Payment", amount:18000, mode:"UPI", party:"Team", notes:"Daily wages" },
  { id:5, date:"05 Apr", site:"Skyline Tower", type:"Expense", head:"Fuel", amount:5800, mode:"Cash", party:"HPCL", notes:"Machinery fuel" },
  { id:6, date:"05 Apr", site:"Bridge Road", type:"Money Sent", head:"Labour Payment", amount:24000, mode:"NEFT", party:"Workers", notes:"Labour pay" },
  { id:7, date:"04 Apr", site:"Harbor Point", type:"Expense", head:"Equipment Rent", amount:15000, mode:"RTGS", party:"Crane Co.", notes:"Crane rental" },
];

const siteBalance = [
  { site:"Skyline Tower", sent:90000, exp:16000 },
  { site:"Bridge Road", sent:75000, exp:36000 },
  { site:"Harbor Point", sent:38000, exp:17000 },
  { site:"Metro Link", sent:30000, exp:12000 },
];

export function InternalCashbook() {
  const [typeFilter, setTypeFilter] = useState("All");
  const filtered = typeFilter==="All" ? transactions : transactions.filter(t=>t.type===typeFilter);
  const totalSent = transactions.filter(t=>t.type==="Money Sent").reduce((a,t)=>a+t.amount,0);
  const totalExp = transactions.filter(t=>t.type==="Expense").reduce((a,t)=>a+t.amount,0);

  return (
    <div className="h-full bg-gray-50 font-sans text-xs overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-center gap-3 flex-shrink-0">
        <div><p className="text-xs font-bold text-gray-900">💰 Cashbook</p><p className="text-[9px] text-gray-400">All transactions · Apr 2026</p></div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5 border border-gray-100">
            <Search className="w-3 h-3 text-gray-400 flex-shrink-0" />
            <input readOnly className="bg-transparent text-[10px] text-gray-600 placeholder-gray-400 outline-none w-24" placeholder="Search transactions…" />
          </div>
          <button className="flex items-center gap-1 text-[9px] border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-500"><Download className="w-2.5 h-2.5"/>Export</button>
          <button className="flex items-center gap-1 text-[9px] bg-blue-600 text-white rounded-lg px-2.5 py-1.5 font-semibold"><Send className="w-2.5 h-2.5"/>Money Sent</button>
          <button className="flex items-center gap-1 text-[9px] bg-red-500 text-white rounded-lg px-2.5 py-1.5 font-semibold"><Plus className="w-2.5 h-2.5"/>Add Expense</button>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-white border-b border-gray-50 px-4 py-1.5 flex items-center gap-3 flex-shrink-0">
        {[
          {label:"Total Sent",val:`₹${(totalSent/100000).toFixed(1)}L`,c:"text-blue-600",icon:<TrendingUp className="w-3 h-3"/>},
          {label:"Total Expenses",val:`₹${(totalExp/100000).toFixed(1)}L`,c:"text-red-600",icon:<TrendingDown className="w-3 h-3"/>},
          {label:"Balance",val:`₹${((totalSent-totalExp)/100000).toFixed(1)}L`,c:"text-emerald-600"},
          {label:"Labour Paid",val:`₹${(transactions.filter(t=>t.head==="Labour Payment").reduce((a,t)=>a+t.amount,0)/1000).toFixed(1)}K`,c:"text-violet-600"},
          {label:"Material Purchased",val:`₹${(transactions.filter(t=>t.head==="Material Purchase").reduce((a,t)=>a+t.amount,0)/100000).toFixed(1)}L`,c:"text-orange-600"},
        ].map(s=>(
          <div key={s.label} className="flex items-center gap-1.5">
            <span className={`text-sm font-bold ${s.c}`}>{s.val}</span>
            <span className="text-[8px] text-gray-400">{s.label}</span>
            <div className="w-px h-4 bg-gray-100 ml-1.5" />
          </div>
        ))}
        <div className="ml-auto flex gap-1">
          {["All","Money Sent","Expense"].map(t=>(
            <button key={t} onClick={()=>setTypeFilter(t)}
              className={`text-[9px] px-2 py-1 rounded-lg font-medium flex items-center gap-0.5 ${typeFilter===t?"bg-blue-600 text-white":"border border-gray-200 text-gray-500 bg-white"}`}>
              {t==="Money Sent"&&<Send className="w-2 h-2"/>}
              {t==="Expense"&&<Wallet className="w-2 h-2"/>}
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-3 space-y-2">
        {/* Filters */}
        <div className="flex items-center gap-2">
          {["All Sites","All Heads","Labour Payment","Material Purchase","Petty Expense","Fuel"].map(f=>(
            <span key={f} className="text-[9px] border border-gray-200 rounded-lg px-1.5 py-0.5 text-gray-500 bg-white cursor-pointer hover:bg-gray-50">{f}</span>
          ))}
        </div>

        {/* Transactions table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[9px] min-w-[500px]">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-[8px] uppercase">
                  <th className="px-3 py-2 text-left">Date</th>
                  <th className="px-3 py-2 text-left">Head</th>
                  <th className="px-3 py-2 text-left">Site</th>
                  <th className="px-3 py-2 text-center">Type</th>
                  <th className="px-3 py-2 text-right">Amount</th>
                  <th className="px-3 py-2 text-left">Mode</th>
                  <th className="px-3 py-2 text-left">Party</th>
                  <th className="px-3 py-2 text-left">Notes</th>
                  <th className="px-3 py-2 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(r=>(
                  <tr key={r.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-3 py-2 text-gray-400">{r.date}</td>
                    <td className="px-3 py-2 font-medium text-gray-800">{r.head}</td>
                    <td className="px-3 py-2 text-gray-500">{r.site}</td>
                    <td className="px-3 py-2 text-center">
                      <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${r.type==="Money Sent"?"bg-emerald-100 text-emerald-700":"bg-red-100 text-red-700"}`}>{r.type}</span>
                    </td>
                    <td className="px-3 py-2 text-right font-bold text-gray-900">₹{r.amount.toLocaleString()}</td>
                    <td className="px-3 py-2">
                      <span className="text-[8px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{r.mode}</span>
                    </td>
                    <td className="px-3 py-2 text-gray-500 truncate max-w-[64px]">{r.party}</td>
                    <td className="px-3 py-2 text-gray-400 truncate max-w-[72px]">{r.notes}</td>
                    <td className="px-3 py-2 text-center"><button className="opacity-0 group-hover:opacity-100 text-gray-400"><MoreHorizontal className="w-3.5 h-3.5 mx-auto"/></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Site balance table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 border-b border-gray-50">
            <p className="text-[10px] font-semibold text-gray-700">🏗️ Site Balance</p>
          </div>
          <table className="w-full text-[9px]">
            <thead><tr className="bg-gray-50 text-gray-400 text-[8px] uppercase"><th className="px-3 py-1.5 text-left">Site</th><th className="px-3 py-1.5 text-right">Sent</th><th className="px-3 py-1.5 text-right">Expenses</th><th className="px-3 py-1.5 text-right">Balance</th><th className="px-3 py-1.5"><div className="w-16"/></th></tr></thead>
            <tbody className="divide-y divide-gray-50">
              {siteBalance.map(r=>{
                const bal = r.sent-r.exp;
                const pct = Math.round((bal/r.sent)*100);
                return (
                  <tr key={r.site} className="hover:bg-gray-50">
                    <td className="px-3 py-2 font-medium text-gray-800">{r.site}</td>
                    <td className="px-3 py-2 text-right text-blue-600 font-medium">₹{(r.sent/1000).toFixed(0)}K</td>
                    <td className="px-3 py-2 text-right text-red-500">₹{(r.exp/1000).toFixed(0)}K</td>
                    <td className="px-3 py-2 text-right font-bold text-emerald-600">₹{(bal/1000).toFixed(0)}K</td>
                    <td className="px-3 py-2">
                      <div className="w-16 bg-gray-100 rounded-full h-1.5"><div className="bg-emerald-500 h-1.5 rounded-full" style={{width:`${pct}%`}}/></div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
