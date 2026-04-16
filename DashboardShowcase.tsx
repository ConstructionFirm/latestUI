import { useState } from "react";
import {
  LayoutDashboard, HardHat, Layers, BookOpen, Users, Wrench, Menu, X,
  Bell, ChevronDown, Download, Plus, TrendingUp, TrendingDown,
  MoreHorizontal, LogOut, Search, Sun, Moon, Calendar, Filter,
} from "lucide-react";

/* ── dummy data ──────────────────────────────────────────────────── */
const labourChartData = [
  { day:"Mon",value:48000 },{ day:"Tue",value:62000 },{ day:"Wed",value:55000 },
  { day:"Thu",value:73000 },{ day:"Fri",value:68000 },{ day:"Sat",value:41000 },{ day:"Sun",value:29000 },
];
const siteChartData = [
  { site:"Skyline",value:80 },{ site:"Bridge",value:55 },{ site:"Harbor",value:70 },{ site:"Metro",value:40 },
];
const attendance = [
  { worker:"Raj Kumar",desig:"Mason",gender:"M",site:"Skyline Tower",date:"07 Apr",status:"Present",hrs:8,wage:650,pay:650 },
  { worker:"Priya Devi",desig:"Labour",gender:"F",site:"Bridge Road",date:"07 Apr",status:"Half Day",hrs:4,wage:500,pay:250 },
  { worker:"Suresh Nair",desig:"Carpenter",gender:"M",site:"Harbor Point",date:"07 Apr",status:"Present",hrs:8,wage:700,pay:700 },
  { worker:"Meena R.",desig:"Helper",gender:"F",site:"Metro Link",date:"07 Apr",status:"Absent",hrs:0,wage:450,pay:0 },
  { worker:"Vijay Singh",desig:"Barmender",gender:"M",site:"Skyline Tower",date:"07 Apr",status:"Present",hrs:8,wage:720,pay:720 },
];
const materials = [
  { date:"07 Apr",site:"Skyline Tower",type:"IN",material:"Cement (OPC 53)",qty:200,unit:"Bags",rate:380,amount:76000,party:"Shree Cement" },
  { date:"07 Apr",site:"Bridge Road",type:"IN",material:"Steel Rods (12mm)",qty:50,unit:"Qtl",rate:5800,amount:290000,party:"JSW Steel" },
  { date:"06 Apr",site:"Harbor Point",type:"OUT",material:"Sand (River)",qty:30,unit:"CFT",rate:45,amount:1350,party:"Used on site" },
  { date:"06 Apr",site:"Metro Link",type:"IN",material:"Bricks",qty:5000,unit:"Nos",rate:8,amount:40000,party:"Local Supplier" },
  { date:"05 Apr",site:"Skyline Tower",type:"OUT",material:"Cement (OPC 53)",qty:80,unit:"Bags",rate:380,amount:30400,party:"Used on site" },
];
const transactions = [
  { date:"07 Apr",site:"Skyline Tower",type:"Money Sent",head:"Labour Payment",amount:32500,mode:"UPI",party:"Raj Kumar",notes:"Weekly wages" },
  { date:"07 Apr",site:"Bridge Road",type:"Expense",head:"Material Purchase",amount:290000,mode:"NEFT",party:"JSW Steel",notes:"Steel rods" },
  { date:"06 Apr",site:"Harbor Point",type:"Expense",head:"Petty Expense",amount:2400,mode:"Cash",party:"Petty cash",notes:"Transport" },
  { date:"06 Apr",site:"Metro Link",type:"Money Sent",head:"Labour Payment",amount:18000,mode:"UPI",party:"Team",notes:"Daily wages" },
  { date:"05 Apr",site:"Skyline Tower",type:"Expense",head:"Fuel",amount:5800,mode:"Cash",party:"HPCL",notes:"Machinery fuel" },
];

/* ── helpers ─────────────────────────────────────────────────────── */
function fmt(n: number) {
  if (n >= 100000) return `₹${(n/100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n/1000).toFixed(1)}K`;
  return `₹${n}`;
}

function StatusBadge({ s }: { s: string }) {
  const map: Record<string,string> = {
    Present:"bg-emerald-100 text-emerald-700",
    "Half Day":"bg-amber-100 text-amber-700",
    Absent:"bg-red-100 text-red-700",
    Leave:"bg-gray-100 text-gray-500",
    IN:"bg-blue-100 text-blue-700",
    OUT:"bg-orange-100 text-orange-700",
    "Money Sent":"bg-emerald-100 text-emerald-700",
    Expense:"bg-red-100 text-red-700",
  };
  return <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${map[s]??"bg-gray-100 text-gray-500"}`}>{s}</span>;
}

function MiniBarChart({ data, color="bg-blue-500" }: { data:{label:string;value:number}[]; color?:string }) {
  const max = Math.max(...data.map(d=>d.value));
  return (
    <div className="flex items-end gap-1.5 h-16 w-full">
      {data.map(d=>(
        <div key={d.label} className="flex flex-col items-center gap-1 flex-1">
          <div className={`w-full ${color} rounded-t-sm opacity-80`} style={{height:`${(d.value/max)*100}%`}} />
          <span className="text-[8px] text-gray-400 font-medium">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ── theme types ─────────────────────────────────────────────────── */
type D = { dark: boolean };

/* ── reusable UI bits ────────────────────────────────────────────── */
function Sel({ label, dark }: { label: string } & D) {
  return (
    <div className="relative flex-shrink-0">
      <select className={`text-[9px] border rounded-md pl-2 pr-5 py-1 appearance-none cursor-pointer focus:outline-none ${dark?"bg-gray-700 border-gray-600 text-gray-200":"bg-white border-gray-200 text-gray-600"}`}>
        <option>{label}</option>
      </select>
      <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 pointer-events-none text-gray-400" />
    </div>
  );
}

function OrangeBtn({ label, icon:Icon }: { label: string; icon?: React.ComponentType<{className?:string}> }) {
  return (
    <button className="flex items-center gap-1 text-[9px] bg-orange-500 hover:bg-orange-600 text-white rounded-md px-2.5 py-1 font-semibold flex-shrink-0 transition-colors">
      {Icon && <Icon className="w-2.5 h-2.5"/>}{label}
    </button>
  );
}

/* ── PAGE SUB-HEADER (title row) ─────────────────────────────────── */
function PageSubHeader({ title, crumb, dark, onToggleDark }: { title:string; crumb:string } & D & { onToggleDark:()=>void }) {
  return (
    <div className={`flex items-center justify-between px-4 py-2 border-b flex-shrink-0 ${dark?"bg-gray-800 border-gray-700":"bg-white border-gray-100"}`}>
      {/* Left: hamburger + title + breadcrumb */}
      <div className="flex items-center gap-2.5">
        <Menu className={`w-3.5 h-3.5 ${dark?"text-gray-400":"text-gray-400"}`} />
        <div>
          <p className={`text-[11px] font-bold leading-tight ${dark?"text-white":"text-gray-900"}`}>{title}</p>
          <p className={`text-[8px] ${dark?"text-gray-400":"text-gray-400"}`}>{crumb}</p>
        </div>
      </div>
      {/* Right: date · All Sites · Export · Theme */}
      <div className="flex items-center gap-1.5">
        <div className={`flex items-center gap-1 border rounded-md px-2 py-1 text-[9px] ${dark?"border-gray-600 bg-gray-700 text-gray-300":"border-gray-200 bg-white text-gray-600"}`}>
          <Calendar className="w-2.5 h-2.5 text-blue-500 flex-shrink-0" />
          <span>07 Apr 2026</span>
        </div>
        <Sel label="All Sites" dark={dark} />
        <button className={`flex items-center gap-1 border rounded-md px-2 py-1 text-[9px] font-medium ${dark?"border-gray-600 bg-gray-700 text-gray-300":"border-gray-200 bg-white text-gray-600"}`}>
          <Download className="w-2.5 h-2.5" />Export
        </button>
        <button onClick={onToggleDark} className={`w-6 h-6 rounded-md flex items-center justify-center border ${dark?"border-gray-600 bg-gray-700 text-yellow-400":"border-gray-200 bg-white text-gray-500"}`}>
          {dark ? <Sun className="w-3 h-3"/> : <Moon className="w-3 h-3"/>}
        </button>
      </div>
    </div>
  );
}

/* ── FILTER ROWS ─────────────────────────────────────────────────── */
function LabourFilterRow({ dark }: D) {
  return (
    <div className={`flex items-center gap-1.5 px-4 py-2 border-b flex-shrink-0 flex-wrap ${dark?"bg-gray-800 border-gray-700":"bg-white border-gray-100"}`}>
      <div className={`flex items-center gap-1 border rounded-md px-2 py-1 text-[9px] flex-shrink-0 ${dark?"border-gray-600 bg-gray-700 text-gray-300":"border-gray-200 bg-white text-gray-600"}`}>
        <input readOnly className="bg-transparent outline-none w-16 text-[9px]" placeholder="04/07/2026" />
        <Calendar className="w-2.5 h-2.5 text-gray-400 flex-shrink-0"/>
      </div>
      <Sel label="All Sites" dark={dark} />
      <Sel label="All Designations" dark={dark} />
      <div className={`flex items-center gap-1 border rounded-md px-2 py-1 flex-1 min-w-24 ${dark?"border-gray-600 bg-gray-700":"border-gray-200 bg-white"}`}>
        <Search className="w-2.5 h-2.5 text-gray-400 flex-shrink-0"/>
        <input readOnly placeholder="Worker name…" className={`bg-transparent text-[9px] outline-none w-full ${dark?"placeholder-gray-500 text-gray-300":"placeholder-gray-300 text-gray-600"}`} />
      </div>
      <OrangeBtn label="+ Add Attendance" />
    </div>
  );
}

function MaterialsFilterRow({ dark }: D) {
  return (
    <div className={`flex items-center gap-1.5 px-4 py-2 border-b flex-shrink-0 flex-wrap ${dark?"bg-gray-800 border-gray-700":"bg-white border-gray-100"}`}>
      <Sel label="All Sites" dark={dark} />
      <Sel label="All Materials" dark={dark} />
      <Sel label="All Types" dark={dark} />
      <div className={`flex items-center gap-1 border rounded-md px-2 py-1 flex-shrink-0 ${dark?"border-gray-600 bg-gray-700 text-gray-300":"border-gray-200 bg-white text-gray-600"}`}>
        <input readOnly placeholder="mm/dd/yyyy" className={`bg-transparent text-[9px] outline-none w-16 ${dark?"placeholder-gray-500":"placeholder-gray-400"}`} />
        <Calendar className="w-2.5 h-2.5 text-gray-400"/>
      </div>
      <div className={`flex items-center gap-1 border rounded-md px-2 py-1 flex-1 min-w-20 ${dark?"border-gray-600 bg-gray-700":"border-gray-200 bg-white"}`}>
        <Search className="w-2.5 h-2.5 text-gray-400 flex-shrink-0"/>
        <input readOnly placeholder="Search…" className={`bg-transparent text-[9px] outline-none w-full ${dark?"placeholder-gray-500 text-gray-300":"placeholder-gray-300 text-gray-600"}`} />
      </div>
      <OrangeBtn label="+ Add Entry" />
    </div>
  );
}

function CashbookFilterRow({ dark }: D) {
  return (
    <div className={`flex items-center gap-1.5 px-4 py-2 border-b flex-shrink-0 flex-wrap ${dark?"bg-gray-800 border-gray-700":"bg-white border-gray-100"}`}>
      <Sel label="All Sites" dark={dark} />
      <Sel label="All Types" dark={dark} />
      <Sel label="All Heads" dark={dark} />
      {["From","To"].map(p=>(
        <div key={p} className={`flex items-center gap-1 border rounded-md px-2 py-1 flex-shrink-0 ${dark?"border-gray-600 bg-gray-700 text-gray-300":"border-gray-200 bg-white text-gray-600"}`}>
          <input readOnly placeholder="mm/dd/yyyy" className={`bg-transparent text-[9px] outline-none w-16 ${dark?"placeholder-gray-500":"placeholder-gray-400"}`} />
          <Calendar className="w-2.5 h-2.5 text-gray-400"/>
        </div>
      ))}
      <div className={`flex items-center gap-1 border rounded-md px-2 py-1 flex-1 min-w-20 ${dark?"border-gray-600 bg-gray-700":"border-gray-200 bg-white"}`}>
        <Search className="w-2.5 h-2.5 text-gray-400 flex-shrink-0"/>
        <input readOnly placeholder="Search…" className={`bg-transparent text-[9px] outline-none w-full ${dark?"placeholder-gray-500 text-gray-300":"placeholder-gray-300 text-gray-600"}`} />
      </div>
      <OrangeBtn label="+ Add Entry" />
    </div>
  );
}

function MastersFilterRow({ dark, masterTab, setMasterTab }: D & { masterTab:string; setMasterTab:(t:string)=>void }) {
  return (
    <div className={`border-b flex-shrink-0 ${dark?"bg-gray-800 border-gray-700":"bg-white border-gray-100"}`}>
      <div className="flex items-center gap-1 px-4 py-2 flex-wrap">
        {[{l:"Sites",e:"🏗️"},{l:"Workers",e:"👷"},{l:"Materials",e:"🧱"}].map(t=>(
          <button key={t.l} onClick={()=>setMasterTab(t.l)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[9px] font-semibold transition-colors ${masterTab===t.l?"bg-orange-500 text-white":"border text-gray-500 "+(dark?"border-gray-600 bg-gray-700 text-gray-300":"border-gray-200 bg-white")}`}>
            <span className="text-xs">{t.e}</span>{t.l}
          </button>
        ))}
        <div className="flex-1 min-w-24" />
        <OrangeBtn label={`+ Add ${masterTab.slice(0,-1)||"Site"}`} />
      </div>
      <div className="flex items-center gap-1.5 px-4 pb-2">
        <div className={`flex items-center gap-1 border rounded-md px-2 py-1 flex-1 ${dark?"border-gray-600 bg-gray-700":"border-gray-200 bg-white"}`}>
          <Search className="w-2.5 h-2.5 text-gray-400 flex-shrink-0"/>
          <input readOnly placeholder="Search…" className={`bg-transparent text-[9px] outline-none w-full ${dark?"placeholder-gray-500 text-gray-300":"placeholder-gray-300 text-gray-600"}`} />
        </div>
      </div>
    </div>
  );
}

/* ── PAGE CONTENTS ───────────────────────────────────────────────── */
function card(dark: boolean) {
  return `rounded-xl border shadow-sm ${dark?"bg-gray-800 border-gray-700":"bg-white border-gray-100"}`;
}
function tx(dark: boolean, level: "1"|"2"|"3" = "1") {
  if (level==="1") return dark?"text-gray-100":"text-gray-900";
  if (level==="2") return dark?"text-gray-300":"text-gray-600";
  return dark?"text-gray-400":"text-gray-400";
}

function OverviewContent({ compact, dark }: { compact?:boolean } & D) {
  const stats = [
    { label:"Active Sites",value:"4",icon:"🏗️",change:"+1",up:true,bg:dark?"bg-blue-900/40":"bg-blue-50",color:"text-blue-500" },
    { label:"Labour Cost",value:"₹2.4K",icon:"👷",change:"+8.2%",up:true,bg:dark?"bg-emerald-900/40":"bg-emerald-50",color:"text-emerald-500" },
    { label:"Material Cost",value:"₹4.1L",icon:"🧱",change:"+12%",up:true,bg:dark?"bg-violet-900/40":"bg-violet-50",color:"text-violet-500" },
    { label:"Net Balance",value:"₹1.8L",icon:"💰",change:"-3.1%",up:false,bg:dark?"bg-amber-900/40":"bg-amber-50",color:"text-amber-500" },
  ];
  return (
    <div className={`space-y-${compact?"2":"3"}`}>
      <div className={`grid ${compact?"grid-cols-2":"grid-cols-4"} gap-2`}>
        {stats.map(s=>(
          <div key={s.label} className={`${s.bg} rounded-xl p-3`}>
            <div className="text-xl mb-1">{s.icon}</div>
            <p className={`text-lg font-bold leading-none ${tx(dark)}`}>{s.value}</p>
            <p className={`text-[9px] mt-0.5 ${tx(dark,"2")}`}>{s.label}</p>
            <div className={`text-[9px] font-medium flex items-center gap-0.5 mt-1 ${s.up?"text-emerald-500":"text-red-500"}`}>
              {s.up?<TrendingUp className="w-2.5 h-2.5"/>:<TrendingDown className="w-2.5 h-2.5"/>}{s.change}
            </div>
          </div>
        ))}
      </div>
      <div className={`grid ${compact?"grid-cols-1":"grid-cols-2"} gap-2`}>
        <div className={card(dark)+" p-3"}>
          <p className={`text-[10px] font-semibold mb-2 ${tx(dark)}`}>📈 Labour Cost – Last 7 Days</p>
          <MiniBarChart data={labourChartData.map(d=>({label:d.day,value:d.value}))} color={dark?"bg-blue-400":"bg-blue-500"} />
        </div>
        <div className={card(dark)+" p-3"}>
          <p className={`text-[10px] font-semibold mb-2 ${tx(dark)}`}>🏗️ Site-wise Cost</p>
          <div className="space-y-2">
            {siteChartData.map(d=>(
              <div key={d.site} className="flex items-center gap-2">
                <span className={`text-[9px] w-10 text-right flex-shrink-0 ${tx(dark,"2")}`}>{d.site}</span>
                <div className={`flex-1 h-2 rounded-full ${dark?"bg-gray-700":"bg-gray-100"}`}>
                  <div className={`h-2 rounded-full ${dark?"bg-blue-400":"bg-blue-500"}`} style={{width:`${d.value}%`}} />
                </div>
                <span className={`text-[9px] w-5 flex-shrink-0 ${tx(dark,"3")}`}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={card(dark)+" overflow-hidden"}>
        <div className={`flex items-center justify-between px-3 py-2 border-b ${dark?"border-gray-700":"border-gray-50"}`}>
          <p className={`text-[10px] font-semibold ${tx(dark)}`}>📋 Site Summary</p>
        </div>
        <table className="w-full text-[9px]">
          <thead>
            <tr className={`uppercase text-[8px] ${dark?"bg-gray-700/50 text-gray-400":"bg-gray-50 text-gray-400"}`}>
              {["Site","Labour","Material","Balance"].map(h=>(
                <th key={h} className="px-3 py-1.5 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className={`divide-y ${dark?"divide-gray-700":"divide-gray-50"}`}>
            {[
              {site:"Skyline Tower",labour:"₹82K",material:"₹2.1L",balance:"₹74K"},
              {site:"Bridge Road",labour:"₹48K",material:"₹3.2L",balance:"₹39K"},
              {site:"Harbor Point",labour:"₹36K",material:"₹98K",balance:"₹21K"},
              {site:"Metro Link",labour:"₹27K",material:"₹54K",balance:"₹18K"},
            ].map(r=>(
              <tr key={r.site} className={dark?"hover:bg-gray-700":"hover:bg-gray-50"}>
                <td className={`px-3 py-1.5 font-medium ${tx(dark)}`}>{r.site}</td>
                <td className={`px-3 py-1.5 ${tx(dark,"2")}`}>{r.labour}</td>
                <td className={`px-3 py-1.5 ${tx(dark,"2")}`}>{r.material}</td>
                <td className="px-3 py-1.5 font-semibold text-emerald-500">{r.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LabourContent({ compact, dark }: { compact?:boolean } & D) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-4 gap-1.5">
        {[{label:"Present",value:"18",c:"text-emerald-600",bg:dark?"bg-emerald-900/40":"bg-emerald-50"},
          {label:"Half Day",value:"3",c:"text-amber-600",bg:dark?"bg-amber-900/40":"bg-amber-50"},
          {label:"Absent",value:"2",c:"text-red-500",bg:dark?"bg-red-900/40":"bg-red-50"},
          {label:"Total Pay",value:"₹2.4K",c:"text-blue-500",bg:dark?"bg-blue-900/40":"bg-blue-50"},
        ].map(s=>(
          <div key={s.label} className={`${s.bg} rounded-lg p-2 text-center`}>
            <p className={`text-sm font-bold leading-none ${s.c}`}>{s.value}</p>
            <p className={`text-[8px] mt-0.5 ${tx(dark,"2")}`}>{s.label}</p>
          </div>
        ))}
      </div>
      <div className={card(dark)+" overflow-hidden"}>
        <div className="overflow-x-auto">
          <table className="w-full text-[9px] min-w-[480px]">
            <thead>
              <tr className={`uppercase text-[8px] ${dark?"bg-gray-700/50 text-gray-400":"bg-gray-50 text-gray-400"}`}>
                <th className="px-2 py-1.5 text-left">Worker</th>
                <th className="px-2 py-1.5 text-left">Desig.</th>
                {!compact&&<th className="px-2 py-1.5 text-left">Site</th>}
                <th className="px-2 py-1.5 text-left">Status</th>
                <th className="px-2 py-1.5 text-right">Hrs</th>
                <th className="px-2 py-1.5 text-right">Pay (₹)</th>
                <th className="px-2 py-1.5 text-center">·</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${dark?"divide-gray-700":"divide-gray-50"}`}>
              {attendance.map(r=>(
                <tr key={r.worker} className={dark?"hover:bg-gray-700":"hover:bg-gray-50"}>
                  <td className={`px-2 py-1.5 font-medium ${tx(dark)}`}>{r.worker}</td>
                  <td className={`px-2 py-1.5 ${tx(dark,"2")}`}>{r.desig}</td>
                  {!compact&&<td className={`px-2 py-1.5 ${tx(dark,"3")}`}>{r.site}</td>}
                  <td className="px-2 py-1.5"><StatusBadge s={r.status} /></td>
                  <td className={`px-2 py-1.5 text-right ${tx(dark,"2")}`}>{r.hrs}</td>
                  <td className={`px-2 py-1.5 text-right font-semibold ${tx(dark)}`}>{r.pay}</td>
                  <td className="px-2 py-1.5 text-center text-gray-400"><MoreHorizontal className="w-3 h-3 mx-auto" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={`px-3 py-1.5 border-t flex items-center justify-between ${dark?"border-gray-700 bg-gray-700/30":"border-gray-50 bg-gray-50"}`}>
          <span className={`text-[9px] ${tx(dark,"2")}`}>Total Pay</span>
          <span className="text-[10px] font-bold text-blue-500">₹2,370</span>
        </div>
      </div>
    </div>
  );
}

function MaterialsContent({ compact, dark }: { compact?:boolean } & D) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-4 gap-1.5">
        {[{label:"IN Value",value:"₹4.1L",c:"text-blue-500",bg:dark?"bg-blue-900/40":"bg-blue-50"},
          {label:"OUT Value",value:"₹31.8K",c:"text-orange-500",bg:dark?"bg-orange-900/40":"bg-orange-50"},
          {label:"IN Entries",value:"18",c:"text-emerald-500",bg:dark?"bg-emerald-900/40":"bg-emerald-50"},
          {label:"OUT Entries",value:"7",c:"text-red-500",bg:dark?"bg-red-900/40":"bg-red-50"},
        ].map(s=>(
          <div key={s.label} className={`${s.bg} rounded-lg p-2 text-center`}>
            <p className={`text-sm font-bold leading-none ${s.c}`}>{s.value}</p>
            <p className={`text-[8px] mt-0.5 ${tx(dark,"2")}`}>{s.label}</p>
          </div>
        ))}
      </div>
      <div className={card(dark)+" overflow-hidden"}>
        <div className="overflow-x-auto">
          <table className="w-full text-[9px] min-w-[480px]">
            <thead>
              <tr className={`uppercase text-[8px] ${dark?"bg-gray-700/50 text-gray-400":"bg-gray-50 text-gray-400"}`}>
                <th className="px-2 py-1.5 text-left">Date</th>
                <th className="px-2 py-1.5 text-left">Material</th>
                {!compact&&<th className="px-2 py-1.5 text-left">Site</th>}
                <th className="px-2 py-1.5 text-center">Type</th>
                <th className="px-2 py-1.5 text-right">Qty</th>
                <th className="px-2 py-1.5 text-right">Amount</th>
                <th className="px-2 py-1.5 text-center">·</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${dark?"divide-gray-700":"divide-gray-50"}`}>
              {materials.map((r,i)=>(
                <tr key={i} className={dark?"hover:bg-gray-700":"hover:bg-gray-50"}>
                  <td className={`px-2 py-1.5 ${tx(dark,"3")}`}>{r.date}</td>
                  <td className={`px-2 py-1.5 font-medium ${tx(dark)}`}>{r.material}</td>
                  {!compact&&<td className={`px-2 py-1.5 ${tx(dark,"2")}`}>{r.site}</td>}
                  <td className="px-2 py-1.5 text-center"><StatusBadge s={r.type} /></td>
                  <td className={`px-2 py-1.5 text-right ${tx(dark,"2")}`}>{r.qty} {r.unit}</td>
                  <td className={`px-2 py-1.5 text-right font-semibold ${tx(dark)}`}>₹{r.amount.toLocaleString()}</td>
                  <td className="px-2 py-1.5 text-center text-gray-400"><MoreHorizontal className="w-3 h-3 mx-auto" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className={card(dark)+" p-3"}>
        <p className={`text-[10px] font-semibold mb-2 ${tx(dark)}`}>📦 Stock (Top Materials)</p>
        <div className="space-y-1.5">
          {[{name:"Cement (OPC 53)",stock:"120 Bags",pct:60},{name:"Steel Rods (12mm)",stock:"30 Qtl",pct:30},{name:"Bricks",stock:"3500 Nos",pct:70}].map(m=>(
            <div key={m.name} className="flex items-center gap-2">
              <span className={`text-[9px] w-28 flex-shrink-0 truncate ${tx(dark,"2")}`}>{m.name}</span>
              <div className={`flex-1 rounded-full h-1.5 ${dark?"bg-gray-700":"bg-gray-100"}`}>
                <div className="bg-blue-400 h-1.5 rounded-full" style={{width:`${m.pct}%`}} />
              </div>
              <span className={`text-[9px] flex-shrink-0 ${tx(dark,"3")}`}>{m.stock}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CashbookContent({ compact, dark }: { compact?:boolean } & D) {
  return (
    <div className="space-y-2">
      <div className={`grid ${compact?"grid-cols-2":"grid-cols-4"} gap-1.5`}>
        {[{label:"Total Sent",value:"₹2.4L",c:"text-blue-500",bg:dark?"bg-blue-900/40":"bg-blue-50"},
          {label:"Total Expenses",value:"₹60K",c:"text-red-500",bg:dark?"bg-red-900/40":"bg-red-50"},
          {label:"Balance",value:"₹1.8L",c:"text-emerald-500",bg:dark?"bg-emerald-900/40":"bg-emerald-50"},
          {label:"Labour Paid",value:"₹50.5K",c:"text-violet-500",bg:dark?"bg-violet-900/40":"bg-violet-50"},
        ].map(s=>(
          <div key={s.label} className={`${s.bg} rounded-lg p-2 text-center`}>
            <p className={`text-sm font-bold leading-none ${s.c}`}>{s.value}</p>
            <p className={`text-[8px] mt-0.5 ${tx(dark,"2")}`}>{s.label}</p>
          </div>
        ))}
      </div>
      <div className={card(dark)+" overflow-hidden"}>
        <div className={`px-3 py-2 border-b ${dark?"border-gray-700":"border-gray-50"}`}>
          <p className={`text-[10px] font-semibold ${tx(dark)}`}>💰 Transactions</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[9px] min-w-[420px]">
            <thead>
              <tr className={`uppercase text-[8px] ${dark?"bg-gray-700/50 text-gray-400":"bg-gray-50 text-gray-400"}`}>
                <th className="px-2 py-1.5 text-left">Date</th>
                <th className="px-2 py-1.5 text-left">Head</th>
                {!compact&&<th className="px-2 py-1.5 text-left">Site</th>}
                <th className="px-2 py-1.5 text-center">Type</th>
                <th className="px-2 py-1.5 text-right">Amount</th>
                <th className="px-2 py-1.5 text-center">·</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${dark?"divide-gray-700":"divide-gray-50"}`}>
              {transactions.map((r,i)=>(
                <tr key={i} className={dark?"hover:bg-gray-700":"hover:bg-gray-50"}>
                  <td className={`px-2 py-1.5 ${tx(dark,"3")}`}>{r.date}</td>
                  <td className={`px-2 py-1.5 font-medium ${tx(dark)}`}>{r.head}</td>
                  {!compact&&<td className={`px-2 py-1.5 ${tx(dark,"2")}`}>{r.site}</td>}
                  <td className="px-2 py-1.5 text-center"><StatusBadge s={r.type} /></td>
                  <td className={`px-2 py-1.5 text-right font-bold ${tx(dark)}`}>₹{r.amount.toLocaleString()}</td>
                  <td className="px-2 py-1.5 text-center text-gray-400"><MoreHorizontal className="w-3 h-3 mx-auto" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className={card(dark)+" overflow-hidden"}>
        <div className={`px-3 py-2 border-b ${dark?"border-gray-700":"border-gray-50"}`}>
          <p className={`text-[10px] font-semibold ${tx(dark)}`}>🏗️ Site Balance</p>
        </div>
        <table className="w-full text-[9px]">
          <thead>
            <tr className={`uppercase text-[8px] ${dark?"bg-gray-700/50 text-gray-400":"bg-gray-50 text-gray-400"}`}>
              {["Site","Sent","Expenses","Balance"].map(h=><th key={h} className={`px-3 py-1.5 ${h==="Site"?"text-left":"text-right"}`}>{h}</th>)}
            </tr>
          </thead>
          <tbody className={`divide-y ${dark?"divide-gray-700":"divide-gray-50"}`}>
            {[{site:"Skyline Tower",sent:"₹90K",exp:"₹16K",bal:"₹74K"},{site:"Bridge Road",sent:"₹75K",exp:"₹36K",bal:"₹39K"},{site:"Harbor Point",sent:"₹38K",exp:"₹17K",bal:"₹21K"}].map(r=>(
              <tr key={r.site} className={dark?"hover:bg-gray-700":"hover:bg-gray-50"}>
                <td className={`px-3 py-1.5 font-medium ${tx(dark)}`}>{r.site}</td>
                <td className={`px-3 py-1.5 text-right ${tx(dark,"2")}`}>{r.sent}</td>
                <td className="px-3 py-1.5 text-right text-red-500">{r.exp}</td>
                <td className="px-3 py-1.5 text-right font-bold text-emerald-500">{r.bal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MastersContent({ masterTab, dark }: { masterTab:string } & D) {
  const siteData = [
    {name:"Skyline Tower",addr:"Andheri East, Mumbai",date:"Jan 10, 2026",sup:"Arvind K.",status:"Active"},
    {name:"Bridge Road",addr:"Worli, Mumbai",date:"Feb 01, 2026",sup:"Suresh M.",status:"Active"},
    {name:"Harbor Point",addr:"BKC, Mumbai",date:"Mar 15, 2026",sup:"Rajesh P.",status:"Active"},
    {name:"Metro Link",addr:"Dadar, Mumbai",date:"Apr 01, 2026",sup:"Mohan S.",status:"Active"},
  ];
  if (masterTab==="Sites") return (
    <div className={card(dark)+" overflow-hidden"}>
      <table className="w-full text-[9px]">
        <thead>
          <tr className={`uppercase text-[8px] ${dark?"bg-gray-700/50 text-gray-400":"bg-gray-50 text-gray-400"}`}>
            {["#","Name","Address","Start Date","Supervisor","Status","·"].map(h=><th key={h} className="px-3 py-1.5 text-left">{h}</th>)}
          </tr>
        </thead>
        <tbody className={`divide-y ${dark?"divide-gray-700":"divide-gray-50"}`}>
          {siteData.map((r,i)=>(
            <tr key={i} className={dark?"hover:bg-gray-700":"hover:bg-gray-50"}>
              <td className={`px-3 py-1.5 ${tx(dark,"3")}`}>{i+1}</td>
              <td className={`px-3 py-1.5 font-medium ${tx(dark)}`}>{r.name}</td>
              <td className={`px-3 py-1.5 ${tx(dark,"2")}`}>{r.addr}</td>
              <td className={`px-3 py-1.5 ${tx(dark,"3")}`}>{r.date}</td>
              <td className={`px-3 py-1.5 ${tx(dark,"2")}`}>{r.sup}</td>
              <td className="px-3 py-1.5"><span className="text-[8px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-semibold">{r.status}</span></td>
              <td className="px-3 py-1.5 text-gray-400"><MoreHorizontal className="w-3 h-3" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  if (masterTab==="Workers") return (
    <div className={card(dark)+" overflow-hidden"}>
      <table className="w-full text-[9px]">
        <thead>
          <tr className={`uppercase text-[8px] ${dark?"bg-gray-700/50 text-gray-400":"bg-gray-50 text-gray-400"}`}>
            {["Worker","Designation","Gender","Site","Wage/Day","Status","·"].map(h=><th key={h} className="px-3 py-1.5 text-left">{h}</th>)}
          </tr>
        </thead>
        <tbody className={`divide-y ${dark?"divide-gray-700":"divide-gray-50"}`}>
          {attendance.map((r,i)=>(
            <tr key={i} className={dark?"hover:bg-gray-700":"hover:bg-gray-50"}>
              <td className={`px-3 py-1.5 font-medium ${tx(dark)}`}>{r.worker}</td>
              <td className={`px-3 py-1.5 ${tx(dark,"2")}`}>{r.desig}</td>
              <td className={`px-3 py-1.5 ${tx(dark,"3")}`}>{r.gender==="M"?"Male":"Female"}</td>
              <td className={`px-3 py-1.5 ${tx(dark,"2")}`}>{r.site}</td>
              <td className={`px-3 py-1.5 font-medium ${tx(dark)}`}>₹{r.wage}</td>
              <td className="px-3 py-1.5"><span className="text-[8px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-semibold">Active</span></td>
              <td className="px-3 py-1.5 text-gray-400"><MoreHorizontal className="w-3 h-3" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <div className={card(dark)+" overflow-hidden"}>
      <table className="w-full text-[9px]">
        <thead>
          <tr className={`uppercase text-[8px] ${dark?"bg-gray-700/50 text-gray-400":"bg-gray-50 text-gray-400"}`}>
            {["Material","Unit","Stock","Min Stock","·"].map(h=><th key={h} className="px-3 py-1.5 text-left">{h}</th>)}
          </tr>
        </thead>
        <tbody className={`divide-y ${dark?"divide-gray-700":"divide-gray-50"}`}>
          {[{n:"Cement (OPC 53)",u:"Bags",s:"120",m:"50"},{n:"Steel Rods (12mm)",u:"Qtl",s:"30",m:"10"},{n:"Bricks",u:"Nos",s:"3500",m:"1000"},{n:"Sand (River)",u:"CFT",s:"45",m:"20"},{n:"Aggregate (20mm)",u:"CUM",s:"8",m:"5"}].map((r,i)=>(
            <tr key={i} className={dark?"hover:bg-gray-700":"hover:bg-gray-50"}>
              <td className={`px-3 py-1.5 font-medium ${tx(dark)}`}>{r.n}</td>
              <td className={`px-3 py-1.5 ${tx(dark,"2")}`}>{r.u}</td>
              <td className={`px-3 py-1.5 font-semibold text-blue-500`}>{r.s}</td>
              <td className={`px-3 py-1.5 ${tx(dark,"3")}`}>{r.m}</td>
              <td className="px-3 py-1.5 text-gray-400"><MoreHorizontal className="w-3 h-3" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── sidebar nav ──────────────────────────────────────────────────── */
type Page = "overview"|"labour"|"materials"|"cashbook"|"sites"|"workers";
const sidebarItems = [
  {id:"overview" as Page, icon:"🏠", label:"Overview"},
  {id:"labour" as Page, icon:"👷", label:"Labour"},
  {id:"materials" as Page, icon:"🧱", label:"Materials"},
  {id:"cashbook" as Page, icon:"💰", label:"Cashbook"},
  {id:"sites" as Page, icon:"🏗️", label:"Sites"},
  {id:"workers" as Page, icon:"👥", label:"Workers"},
];

const pageMeta: Record<Page, { title: string; crumb: string }> = {
  overview: { title:"Overview", crumb:"Dashboard › Overview" },
  labour: { title:"Labour", crumb:"Dashboard › Labour" },
  materials: { title:"Materials", crumb:"Dashboard › Materials" },
  cashbook: { title:"Cashbook", crumb:"Dashboard › Cashbook" },
  sites: { title:"Masters", crumb:"Dashboard › Masters" },
  workers: { title:"Masters", crumb:"Dashboard › Masters" },
};

/* ── DESKTOP DASHBOARD ──────────────────────────────────────────── */
export function DesktopDashboard() {
  const [page, setPage] = useState<Page>("overview");
  const [dark, setDark] = useState(false);
  const [masterTab, setMasterTab] = useState("Sites");

  const bg = dark ? "bg-gray-900" : "bg-gray-50";
  const sidebarBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";
  const headerBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";

  return (
    <div className={`flex h-full text-sm font-sans overflow-hidden ${bg}`}>
      {/* Sidebar */}
      <aside className={`w-44 border-r flex flex-col py-3 px-2 flex-shrink-0 ${sidebarBg}`}>
        <div className="flex items-center gap-1.5 px-2 mb-4">
          <span className="text-lg">🏗️</span>
          <div>
            <p className={`font-bold text-sm leading-tight ${dark?"text-white":"text-gray-900"}`}>ConstructCo</p>
            <p className={`text-[8px] ${dark?"text-gray-400":"text-gray-400"}`}>Management System</p>
          </div>
        </div>
        <nav className="flex-1 space-y-0.5">
          {sidebarItems.map(item=>(
            <button key={item.id} onClick={()=>setPage(item.id)}
              className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                page===item.id ? "bg-blue-600 text-white font-medium"
                : dark ? "text-gray-400 hover:bg-gray-700 hover:text-gray-100"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`}>
              <span className="text-sm">{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>
        <div className={`border-t pt-2 mt-2 ${dark?"border-gray-700":"border-gray-100"}`}>
          <div className="px-2.5 py-1.5 flex items-center gap-1.5">
            <div className="w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center text-white text-[8px] font-bold">TG</div>
            <div>
              <p className={`text-[8px] font-semibold ${dark?"text-gray-200":"text-gray-800"}`}>test@gmail.com</p>
              <p className="text-[7px] text-blue-500">👑 Admin</p>
            </div>
          </div>
          <button className={`w-full flex items-center gap-2 px-2.5 py-1 rounded-lg text-[10px] ${dark?"text-gray-400 hover:bg-gray-700":"text-gray-400 hover:bg-gray-50"}`}>
            <LogOut className="w-3 h-3" />Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Global top bar */}
        <header className={`border-b h-9 flex items-center px-4 gap-3 flex-shrink-0 ${headerBg}`}>
          <div className={`flex items-center gap-1.5 flex-1 max-w-xs rounded-lg px-2.5 py-1 border ${dark?"bg-gray-700 border-gray-600":"bg-gray-50 border-gray-100"}`}>
            <Search className="w-3 h-3 text-gray-400 flex-shrink-0" />
            <input className={`bg-transparent text-[10px] placeholder-gray-400 outline-none w-full ${dark?"text-gray-300":"text-gray-600"}`} placeholder="Search sites, workers…" readOnly />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="relative p-1 text-gray-400"><Bell className="w-3.5 h-3.5" /><span className="absolute top-0 right-0 w-1.5 h-1.5 bg-blue-600 rounded-full" /></button>
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center text-white text-[8px] font-bold">TG</div>
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </div>
          </div>
        </header>

        {/* Page sub-header */}
        <PageSubHeader
          title={pageMeta[page].title}
          crumb={pageMeta[page].crumb}
          dark={dark}
          onToggleDark={()=>setDark(!dark)}
        />

        {/* Page filter row */}
        {page==="labour" && <LabourFilterRow dark={dark} />}
        {page==="materials" && <MaterialsFilterRow dark={dark} />}
        {page==="cashbook" && <CashbookFilterRow dark={dark} />}
        {(page==="sites"||page==="workers") && (
          <MastersFilterRow dark={dark} masterTab={masterTab} setMasterTab={setMasterTab} />
        )}

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-3">
          {page==="overview" && <OverviewContent dark={dark} />}
          {page==="labour" && <LabourContent dark={dark} />}
          {page==="materials" && <MaterialsContent dark={dark} />}
          {page==="cashbook" && <CashbookContent dark={dark} />}
          {(page==="sites"||page==="workers") && <MastersContent masterTab={masterTab} dark={dark} />}
        </main>
      </div>
    </div>
  );
}

/* ── MOBILE DASHBOARD ────────────────────────────────────────────── */
const mobileTabItems = [
  {id:"overview" as Page,icon:"🏠",label:"Overview"},
  {id:"labour" as Page,icon:"👷",label:"Labour"},
  {id:"materials" as Page,icon:"🧱",label:"Materials"},
  {id:"cashbook" as Page,icon:"💰",label:"Cashbook"},
];

export function MobileDashboard() {
  const [page, setPage] = useState<Page>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const bg = dark ? "bg-gray-900" : "bg-gray-50";
  const headerBg = dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";

  return (
    <div className={`flex flex-col h-full font-sans overflow-hidden relative ${bg}`}>
      <header className={`border-b px-3 py-2 flex items-center justify-between flex-shrink-0 ${headerBg}`}>
        <div className="flex items-center gap-1.5">
          <span className="text-base">🏗️</span>
          <p className={`font-bold text-xs ${dark?"text-white":"text-gray-900"}`}>ConstructCo</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={()=>setDark(!dark)} className={`w-5 h-5 rounded flex items-center justify-center ${dark?"text-yellow-400":"text-gray-400"}`}>
            {dark?<Sun className="w-3 h-3"/>:<Moon className="w-3 h-3"/>}
          </button>
          <button className="relative p-1 text-gray-400"><Bell className="w-3.5 h-3.5" /><span className="absolute top-0 right-0 w-1.5 h-1.5 bg-blue-600 rounded-full" /></button>
          <button className="p-1 text-gray-500" onClick={()=>setMenuOpen(!menuOpen)}>
            {menuOpen?<X className="w-4 h-4"/>:<Menu className="w-4 h-4"/>}
          </button>
        </div>
      </header>

      {/* Date/site bar */}
      <div className={`flex items-center gap-1.5 px-3 py-1.5 border-b flex-shrink-0 ${dark?"bg-gray-800 border-gray-700":"bg-white border-gray-100"}`}>
        <div className={`flex items-center gap-1 border rounded px-1.5 py-0.5 text-[8px] flex-shrink-0 ${dark?"border-gray-600 bg-gray-700 text-gray-300":"border-gray-200 bg-white text-gray-600"}`}>
          <Calendar className="w-2 h-2 text-blue-500"/>07 Apr 2026
        </div>
        <div className="relative flex-shrink-0">
          <select className={`text-[8px] border rounded pl-1.5 pr-4 py-0.5 appearance-none ${dark?"border-gray-600 bg-gray-700 text-gray-300":"border-gray-200 bg-white text-gray-500"}`}><option>All Sites</option></select>
          <ChevronDown className="absolute right-0.5 top-1/2 -translate-y-1/2 w-2 h-2 text-gray-400 pointer-events-none"/>
        </div>
        <button className={`ml-auto flex items-center gap-0.5 text-[8px] border rounded px-1.5 py-0.5 ${dark?"border-gray-600 bg-gray-700 text-gray-300":"border-gray-200 bg-white text-gray-500"}`}>
          <Download className="w-2 h-2"/>Export
        </button>
      </div>

      {menuOpen && (
        <div className="absolute inset-0 z-30 flex">
          <div className={`w-44 shadow-2xl flex flex-col py-4 px-2 ${dark?"bg-gray-800":"bg-white"}`}>
            <div className="flex items-center gap-1.5 px-2 mb-4">
              <span>🏗️</span>
              <p className={`font-bold text-sm ${dark?"text-white":"text-gray-900"}`}>ConstructCo</p>
            </div>
            <nav className="flex-1 space-y-0.5">
              {sidebarItems.map(item=>(
                <button key={item.id} onClick={()=>{setPage(item.id);setMenuOpen(false);}}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs ${page===item.id?"bg-blue-600 text-white":dark?"text-gray-400 hover:bg-gray-700":"text-gray-500 hover:bg-gray-50"}`}>
                  <span>{item.icon}</span>{item.label}
                </button>
              ))}
            </nav>
            <div className={`border-t pt-2 mt-2 ${dark?"border-gray-700":"border-gray-100"}`}>
              <div className="px-2.5 py-1.5 flex items-center gap-1.5">
                <div className="w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0">TG</div>
                <div className="min-w-0">
                  <p className={`text-[9px] font-semibold truncate ${dark?"text-gray-200":"text-gray-800"}`}>test@gmail.com</p>
                  <p className="text-[8px] text-blue-500">👑 Admin</p>
                </div>
              </div>
              <button className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs mt-0.5 ${dark?"text-gray-400 hover:bg-gray-700":"text-gray-400 hover:bg-gray-50"}`}>
                <LogOut className="w-3.5 h-3.5" />Sign Out
              </button>
            </div>
          </div>
          <div className="flex-1 bg-black/30 backdrop-blur-sm" onClick={()=>setMenuOpen(false)} />
        </div>
      )}

      <main className="flex-1 overflow-y-auto p-2.5 pb-12">
        {page==="overview" && <OverviewContent compact dark={dark} />}
        {page==="labour" && <LabourContent compact dark={dark} />}
        {page==="materials" && <MaterialsContent compact dark={dark} />}
        {page==="cashbook" && <CashbookContent compact dark={dark} />}
        {(page==="sites"||page==="workers") && (
          <div className="space-y-2">
            {[{name:"Skyline Tower",addr:"Andheri East",sup:"Arvind K."},{name:"Bridge Road",addr:"Worli",sup:"Suresh M."},{name:"Harbor Point",addr:"BKC",sup:"Rajesh P."},{name:"Metro Link",addr:"Dadar",sup:"Mohan S."}].map((s,i)=>(
              <div key={i} className={`rounded-xl border p-3 shadow-sm ${dark?"bg-gray-800 border-gray-700":"bg-white border-gray-100"}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className={`text-xs font-semibold ${dark?"text-white":"text-gray-800"}`}>{s.name}</p>
                    <p className={`text-[9px] ${dark?"text-gray-400":"text-gray-400"}`}>{s.addr} · {s.sup}</p>
                  </div>
                  <span className="text-[8px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-semibold">Active</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <nav className={`absolute bottom-0 left-0 right-0 border-t flex items-center justify-around py-1.5 ${dark?"bg-gray-800 border-gray-700":"bg-white border-gray-100"}`}>
        {mobileTabItems.map(item=>(
          <button key={item.id} onClick={()=>setPage(item.id)} className="flex flex-col items-center gap-0.5 px-2 py-0.5">
            <span className={`text-base leading-none ${page===item.id?"opacity-100":"opacity-35"}`}>{item.icon}</span>
            <span className={`text-[8px] font-medium ${page===item.id?dark?"text-blue-400":"text-blue-600":dark?"text-gray-500":"text-gray-400"}`}>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

/* ── BROWSER / PHONE FRAMES ──────────────────────────────────────── */
function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col rounded-xl overflow-hidden shadow-2xl border border-gray-200 w-full h-full">
      <div className="bg-[#efefef] border-b border-gray-300 px-3 py-1.5 flex items-center gap-2 flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-2 bg-white rounded-md px-2.5 py-0.5 flex items-center gap-1.5 border border-gray-200">
          <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
          <span className="text-[10px] text-gray-500 truncate">constructco.app/dashboard</span>
        </div>
      </div>
      <div className="flex-1 min-h-0">{children}</div>
    </div>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-[2.5rem] overflow-hidden border-[5px] border-gray-800 bg-gray-800 shadow-2xl w-full h-full">
      <div className="absolute -left-[6px] top-20 w-[4px] h-7 bg-gray-700 rounded-l-sm" />
      <div className="absolute -left-[6px] top-32 w-[4px] h-12 bg-gray-700 rounded-l-sm" />
      <div className="absolute -left-[6px] top-48 w-[4px] h-12 bg-gray-700 rounded-l-sm" />
      <div className="absolute -right-[6px] top-28 w-[4px] h-16 bg-gray-700 rounded-r-sm" />
      <div className="flex flex-col h-full rounded-[2.1rem] overflow-hidden bg-white">
        <div className="bg-white px-4 pt-1.5 pb-1 flex items-center justify-between flex-shrink-0 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-gray-800 rounded-b-xl" />
          <span className="text-[8px] font-bold text-gray-800 z-10">9:41</span>
          <div className="flex items-center gap-1 z-10">
            <div className="flex items-end gap-px h-2">{[1,2,3,4].map(h=><div key={h} className="w-0.5 bg-gray-800 rounded-sm" style={{height:`${h*25}%`}}/>)}</div>
            <div className="w-4 h-2 border border-gray-800 rounded-sm overflow-hidden ml-0.5"><div className="bg-gray-800 w-4/5 h-full" /></div>
          </div>
        </div>
        <div className="flex-1 min-h-0">{children}</div>
      </div>
    </div>
  );
}

/* ── MAIN EXPORT ─────────────────────────────────────────────────── */
export function DashboardShowcase() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 flex flex-col items-center justify-center p-6 font-sans">
      <div className="text-center mb-5">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">🏗️ ConstructCo — Dashboard Mockup</h1>
        <p className="text-gray-400 mt-1 text-xs">Construction Management System · Dark/Light Toggle · Date · Site Filter · Export</p>
      </div>
      <div className="w-full max-w-[1500px] flex gap-8 items-start justify-center">
        <div className="flex-[3] flex flex-col items-center gap-3 min-w-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-widest">Desktop View</span>
          </div>
          <div className="w-full" style={{paddingBottom:"56.25%",position:"relative"}}>
            <div className="absolute inset-0"><BrowserFrame><DesktopDashboard /></BrowserFrame></div>
          </div>
          <p className="text-[10px] text-gray-400">Per-page header · Date · All Sites · Export · Dark/Light toggle · Page-specific filter rows</p>
        </div>
        <div className="flex flex-col items-center gap-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-violet-500" />
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-widest">Mobile View</span>
          </div>
          <div style={{width:232,height:464}}>
            <PhoneFrame><MobileDashboard /></PhoneFrame>
          </div>
          <p className="text-[10px] text-gray-400">Dark/Light + Date + Sites + Export strip</p>
        </div>
      </div>
      <p className="mt-5 text-[10px] text-gray-400">test@gmail.com · 👑 Admin · Full access + Masters</p>
    </div>
  );
}
