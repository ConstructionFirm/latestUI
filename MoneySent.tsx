import { X, Calendar, DollarSign, Send, RefreshCw, AlertCircle, Save, ChevronDown, Building2, CheckCircle2, Clock, Banknote } from "lucide-react";

const sites = ["Skyline Tower", "Bridge Road", "Harbor Point", "Metro Link"];
const paymentModes = ["Cash", "UPI", "NEFT", "RTGS", "Cheque", "IMPS"];

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-gray-700 flex items-center gap-1">
        {label}
        {required && <span className="text-red-400 text-[10px]">*</span>}
      </label>
      {children}
    </div>
  );
}

function Input({ type = "text", placeholder, icon: Icon }: { type?: string; placeholder: string; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="relative">
      {Icon && <Icon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />}
      <input
        type={type}
        placeholder={placeholder}
        readOnly
        className={`w-full text-xs border border-gray-200 rounded-lg py-2 text-gray-700 bg-white focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 placeholder-gray-400 ${Icon ? "pl-8 pr-3" : "px-3"}`}
      />
    </div>
  );
}

function Select({ options, placeholder }: { options: string[]; placeholder: string }) {
  return (
    <div className="relative">
      <select className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 text-gray-700 bg-white appearance-none focus:outline-none focus:border-blue-400 pr-8">
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
    </div>
  );
}

const recentSent = [
  { site: "Skyline Tower", amount: "₹32,500", mode: "UPI", date: "07 Apr", status: "done" },
  { site: "Bridge Road", amount: "₹18,000", mode: "NEFT", date: "06 Apr", status: "done" },
  { site: "Metro Link", amount: "₹9,500", mode: "Cash", date: "05 Apr", status: "done" },
];

export function MoneySent() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-4 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <Send className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Money Sent to Site</h2>
                <p className="text-[10px] text-blue-100">Record funds dispatched to site</p>
              </div>
            </div>
            <button className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {/* Quick site balance overview */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Site Balances</p>
          <div className="space-y-1.5">
            {[
              { site: "Skyline Tower", sent: "₹90K", bal: "₹74K", pct: 82 },
              { site: "Bridge Road", sent: "₹75K", bal: "₹39K", pct: 52 },
              { site: "Harbor Point", sent: "₹38K", bal: "₹21K", pct: 55 },
              { site: "Metro Link", sent: "₹30K", bal: "₹18K", pct: 60 },
            ].map(s => (
              <div key={s.site} className="flex items-center gap-2">
                <span className="text-[9px] text-gray-600 w-24 flex-shrink-0 font-medium">{s.site}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                  <div className="bg-blue-400 h-1.5 rounded-full" style={{ width: `${s.pct}%` }} />
                </div>
                <span className="text-[9px] font-bold text-emerald-600 w-10 text-right">{s.bal}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest">New Transfer</p>

          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Date" required>
              <Input type="date" placeholder="07 Apr 2026" icon={Calendar} />
            </Field>
            <Field label="Site" required>
              <Select options={sites} placeholder="Select site" />
            </Field>
          </div>

          {/* Amount — hero field */}
          <div>
            <label className="text-xs font-medium text-gray-700 block mb-1">
              Amount (₹) <span className="text-red-400 text-[10px]">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xl font-bold text-blue-600">₹</span>
              <input
                type="number"
                readOnly
                placeholder="0"
                className="w-full text-xl font-bold border-2 border-gray-200 rounded-xl pl-9 pr-4 py-3 text-gray-900 bg-white focus:outline-none focus:border-blue-400 placeholder-gray-200 tracking-tight"
              />
            </div>
          </div>

          <Field label="Payment Mode" required>
            <div className="grid grid-cols-3 gap-1.5">
              {paymentModes.map((m) => (
                <button
                  key={m}
                  className={`py-1.5 px-1 rounded-lg text-[10px] font-medium border transition-all flex items-center justify-center gap-1 ${
                    m === "UPI" ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"
                  }`}
                >
                  <Banknote className="w-3 h-3" />
                  {m}
                </button>
              ))}
            </div>
          </Field>

          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Sent By">
              <Input placeholder="Admin name" icon={Building2} />
            </Field>
            <Field label="Received By">
              <Input placeholder="Supervisor name" />
            </Field>
          </div>

          <Field label="Transaction Ref.">
            <Input placeholder="UTR / Cheque no. / Reference" />
          </Field>

          <Field label="Notes">
            <textarea
              readOnly
              rows={1}
              placeholder="Purpose of transfer…"
              className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 text-gray-700 bg-white focus:outline-none resize-none placeholder-gray-400"
            />
          </Field>
        </div>

        {/* Recent sent */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-4 py-2.5 border-b border-gray-50 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            <p className="text-xs font-semibold text-gray-700">Recent Transfers</p>
          </div>
          <div className="divide-y divide-gray-50">
            {recentSent.map((r, i) => (
              <div key={i} className="flex items-center gap-2.5 px-4 py-2">
                <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800">{r.site}</p>
                  <p className="text-[9px] text-gray-400">{r.mode} · {r.date}</p>
                </div>
                <p className="text-xs font-bold text-gray-900">{r.amount}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex gap-2">
            <button className="flex-1 py-2 rounded-xl text-xs font-semibold border border-gray-200 text-gray-600 bg-white hover:bg-gray-50">
              Cancel
            </button>
            <button className="flex-1 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center gap-1.5">
              <Send className="w-3.5 h-3.5" />
              Confirm Transfer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
