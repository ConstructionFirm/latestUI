import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, HardHat } from "lucide-react";

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col rounded-xl overflow-hidden shadow-xl border border-gray-200 h-full">
      <div className="bg-[#efefef] border-b border-gray-300 px-3 py-1.5 flex items-center gap-2 flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-2 bg-white rounded-md px-2.5 py-0.5 flex items-center gap-1.5 border border-gray-200">
          <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
          <span className="text-[10px] text-gray-500 truncate">constructco.app/login</span>
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-[2rem] border-[5px] border-gray-800 bg-gray-800 shadow-2xl overflow-hidden h-full">
      <div className="absolute -left-[5px] top-16 w-[4px] h-8 bg-gray-700 rounded-l-sm" />
      <div className="absolute -left-[5px] top-28 w-[4px] h-12 bg-gray-700 rounded-l-sm" />
      <div className="absolute -right-[5px] top-22 w-[4px] h-16 bg-gray-700 rounded-r-sm" />
      <div className="flex flex-col rounded-[1.7rem] overflow-hidden bg-white h-full">
        <div className="bg-white px-4 pt-1.5 pb-1 flex items-center justify-between flex-shrink-0 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-gray-800 rounded-b-xl" />
          <span className="text-[8px] font-bold text-gray-800 z-10">9:41</span>
          <div className="flex items-center gap-0.5 z-10">
            <div className="flex items-end gap-px h-2">{[1,2,3,4].map(h=><div key={h} className="w-0.5 bg-gray-800 rounded-sm" style={{height:`${h*25}%`}} />)}</div>
            <div className="w-4 h-2 border border-gray-800 rounded-sm overflow-hidden ml-0.5"><div className="bg-gray-800 w-4/5 h-full" /></div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

function DesktopLogin() {
  const [show, setShow] = useState(false);
  const [tab, setTab] = useState<"signin"|"signup">("signin");
  return (
    <div className="h-full flex bg-white font-sans overflow-hidden">
      {/* Left panel — brand */}
      <div className="w-1/2 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 flex flex-col items-center justify-center p-10 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({length:6}).map((_,i)=>(
            <div key={i} className="absolute border-2 border-white rounded-full" style={{width:`${(i+1)*120}px`,height:`${(i+1)*120}px`,top:`50%`,left:`50%`,transform:'translate(-50%,-50%)'}} />
          ))}
        </div>
        <div className="relative z-10 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/30">
            <span className="text-3xl">🏗️</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">ConstructCo</h1>
          <p className="text-blue-200 text-sm mb-8">Construction Management System</p>
          {/* Role cards */}
          <div className="grid grid-cols-2 gap-2 max-w-xs">
            {[{icon:"👑",role:"Admin",desc:"Full access + Masters"},{icon:"🦺",role:"Supervisor",desc:"Labour + Materials"},{icon:"⚙️",role:"Engineer",desc:"Labour + Materials"},{icon:"🗂️",role:"Accountant",desc:"Cashbook only"}].map(r=>(
              <div key={r.role} className="bg-white/10 backdrop-blur-sm rounded-xl p-2.5 border border-white/20 text-left">
                <div className="text-base mb-0.5">{r.icon}</div>
                <p className="text-white text-xs font-semibold">{r.role}</p>
                <p className="text-blue-200 text-[9px] leading-tight">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Right panel — form */}
      <div className="w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-sm">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Welcome back</h2>
            <p className="text-gray-400 text-xs mt-1">Sign in to your account</p>
          </div>
          {/* Tabs */}
          <div className="flex rounded-xl border border-gray-200 overflow-hidden mb-5 bg-white">
            <button onClick={()=>setTab("signin")} className={`flex-1 py-2 text-xs font-semibold transition-colors ${tab==="signin"?"bg-blue-600 text-white":"text-gray-500 hover:bg-gray-50"}`}>Sign In</button>
            <button onClick={()=>setTab("signup")} className={`flex-1 py-2 text-xs font-semibold transition-colors ${tab==="signup"?"bg-blue-600 text-white":"text-gray-500 hover:bg-gray-50"}`}>Create Account</button>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-700 block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <input readOnly defaultValue="test@gmail.com" className="w-full text-xs border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-gray-700 bg-white focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 block mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <input readOnly type={show?"text":"password"} defaultValue="Qwerty@123" className="w-full text-xs border border-gray-200 rounded-xl pl-9 pr-9 py-2.5 text-gray-700 bg-white focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                <button onClick={()=>setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {show?<EyeOff className="w-3.5 h-3.5"/>:<Eye className="w-3.5 h-3.5"/>}
                </button>
              </div>
            </div>
            {tab==="signup" && (
              <div>
                <label className="text-xs font-medium text-gray-700 block mb-1">Role</label>
                <div className="relative">
                  <select className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2.5 bg-white appearance-none focus:outline-none focus:border-blue-400 pr-8">
                    <option>Select your role</option>
                    <option>Admin</option><option>Supervisor</option><option>Engineer</option><option>Accountant</option>
                  </select>
                </div>
              </div>
            )}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-3 h-3 accent-blue-600" />
                Remember me
              </label>
              <button className="text-xs text-blue-600 font-medium hover:underline">Forgot password?</button>
            </div>
            <button className="w-full py-2.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors">
              {tab==="signin"?"Sign In →":"Create Account →"}
            </button>
          </div>
          <p className="text-center text-[10px] text-gray-400 mt-4">Protected by role-based access control</p>
        </div>
      </div>
    </div>
  );
}

function MobileLogin() {
  const [show, setShow] = useState(false);
  return (
    <div className="flex flex-col bg-white h-full">
      {/* Top brand */}
      <div className="bg-gradient-to-br from-blue-700 to-blue-500 px-5 pt-6 pb-8 text-center relative overflow-hidden flex-shrink-0">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-40 h-40 border-2 border-white rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute w-64 h-64 border-2 border-white rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="relative z-10">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-white/30">
            <span className="text-2xl">🏗️</span>
          </div>
          <h1 className="text-base font-bold text-white">ConstructCo</h1>
          <p className="text-blue-200 text-[10px] mt-0.5">Construction Management System</p>
        </div>
      </div>
      {/* Form */}
      <div className="flex-1 px-4 pt-5 pb-4 space-y-3 overflow-y-auto bg-gray-50">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Welcome back 👋</h2>
          <p className="text-[10px] text-gray-400 mt-0.5">Sign in to your account</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3.5 space-y-2.5">
          <div>
            <label className="text-[9px] font-medium text-gray-700 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
              <input readOnly defaultValue="test@gmail.com" className="w-full text-[10px] border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-gray-700 bg-white" />
            </div>
          </div>
          <div>
            <label className="text-[9px] font-medium text-gray-700 block mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
              <input readOnly type={show?"text":"password"} defaultValue="Qwerty@123" className="w-full text-[10px] border border-gray-200 rounded-lg pl-8 pr-8 py-2 text-gray-700 bg-white" />
              <button onClick={()=>setShow(!show)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400">{show?<EyeOff className="w-3 h-3"/>:<Eye className="w-3 h-3"/>}</button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-1 text-[9px] text-gray-600"><input type="checkbox" defaultChecked className="w-2.5 h-2.5 accent-blue-600" />Remember me</label>
            <button className="text-[9px] text-blue-600 font-medium">Forgot password?</button>
          </div>
          <button className="w-full py-2 rounded-xl text-xs font-bold bg-blue-600 text-white">Sign In →</button>
          <button className="w-full py-2 rounded-xl text-xs font-semibold border border-gray-200 text-gray-600 bg-white">Create Account</button>
        </div>
        {/* Role grid */}
        <div>
          <p className="text-[9px] text-gray-400 font-medium mb-1.5">Available roles:</p>
          <div className="grid grid-cols-2 gap-1.5">
            {[{icon:"👑",role:"Admin"},{icon:"🦺",role:"Supervisor"},{icon:"⚙️",role:"Engineer"},{icon:"🗂️",role:"Accountant"}].map(r=>(
              <div key={r.role} className="bg-white rounded-xl p-2 border border-gray-100 flex items-center gap-1.5">
                <span className="text-sm">{r.icon}</span>
                <span className="text-[9px] font-semibold text-gray-700">{r.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 flex flex-col items-center justify-center p-6 font-sans">
      <div className="text-center mb-5">
        <h1 className="text-2xl font-bold text-gray-900">Login Page</h1>
        <p className="text-gray-400 text-xs mt-1">ConstructCo · Role-based Access Control · test@gmail.com</p>
      </div>
      <div className="w-full max-w-[1300px] flex gap-8 items-start justify-center">
        {/* Desktop */}
        <div className="flex-[3] flex flex-col items-center gap-3 min-w-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-widest">Desktop View</span>
          </div>
          <div className="w-full" style={{paddingBottom:"56.25%",position:"relative"}}>
            <div className="absolute inset-0"><BrowserFrame><DesktopLogin /></BrowserFrame></div>
          </div>
          <p className="text-[10px] text-gray-400">Split layout · Brand panel left · Sign in form right</p>
        </div>
        {/* Mobile */}
        <div className="flex flex-col items-center gap-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-violet-500" />
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-widest">Mobile View</span>
          </div>
          <div style={{width:230,height:460}}>
            <PhoneFrame><MobileLogin /></PhoneFrame>
          </div>
          <p className="text-[10px] text-gray-400">Stacked · Brand top · Form below</p>
        </div>
      </div>
    </div>
  );
}
