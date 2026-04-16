import { X, Calendar, DollarSign, User, FileText, Save, ChevronDown, Wallet, Building2, CreditCard, ArrowDownToLine } from "lucide-react";

const sites = ["Skyline Tower", "Bridge Road", "Harbor Point", "Metro Link"];
const expenseHeads = ["Labour Payment", "Material Purchase", "Petty Expense", "Fuel", "Equipment Rent", "Repair & Maintenance", "Admin", "Other"];
const paymentModes = ["Cash", "UPI", "NEFT", "RTGS", "Cheque", "Online Transfer"];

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

function Input({ type = "text", placeholder, icon: Icon, prefix }: { type?: string; placeholder: string; icon?: React.ComponentType<{ className?: string }>; prefix?: string }) {
  return (
    <div className="relative">
      {Icon && <Icon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />}
      {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 font-medium">{prefix}</span>}
      <input
        type={type}
        placeholder={placeholder}
        readOnly
        className={`w-full text-xs border border-gray-200 rounded-lg py-2 text-gray-700 bg-white focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 placeholder-gray-400 ${Icon ? "pl-8 pr-3" : prefix ? "pl-6 pr-3" : "px-3"}`}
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

export function AddCashbook() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-4 overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-sm">💰</span>
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Add Cashbook Entry</h2>
                <p className="text-[10px] text-emerald-100">Record money sent or expense</p>
              </div>
            </div>
            <button className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Type selector */}
        <div className="p-3 border-b border-gray-50">
          <div className="grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-sm">
              <ArrowDownToLine className="w-3.5 h-3.5" />
              Money Sent
            </button>
            <button className="flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-medium hover:bg-gray-50">
              <Wallet className="w-3.5 h-3.5" />
              Expense
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {/* Core entry */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest">Transaction Details</p>

          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Date" required>
              <Input type="date" placeholder="07 Apr 2026" icon={Calendar} />
            </Field>
            <Field label="Site" required>
              <Select options={sites} placeholder="Select site" />
            </Field>
          </div>

          <Field label="Expense Head" required>
            <Select options={expenseHeads} placeholder="Select head" />
          </Field>

          {/* Amount — prominent */}
          <div>
            <label className="text-xs font-medium text-gray-700 block mb-1">
              Amount (₹) <span className="text-red-400 text-[10px]">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg font-bold text-emerald-600">₹</span>
              <input
                type="number"
                readOnly
                placeholder="0.00"
                className="w-full text-base font-bold border-2 border-gray-200 rounded-xl pl-8 pr-4 py-2.5 text-gray-800 bg-white focus:outline-none focus:border-emerald-400 placeholder-gray-200 focus:ring-1 focus:ring-emerald-100"
              />
            </div>
          </div>

          <Field label="Payment Mode" required>
            <div className="grid grid-cols-3 gap-1.5">
              {paymentModes.map((m) => (
                <button
                  key={m}
                  className={`py-1.5 px-1 rounded-lg text-[10px] font-medium border transition-all ${
                    m === "UPI"
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </Field>
        </div>

        {/* Party details */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest">Party Details</p>

          <Field label="Party / Payee Name">
            <Input placeholder="e.g. Raj Kumar or JSW Steel" icon={User} />
          </Field>

          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Transaction Ref.">
              <Input placeholder="UPI / Cheque no." icon={CreditCard} />
            </Field>
            <Field label="Bank / UPI ID">
              <Input placeholder="Optional" icon={Building2} />
            </Field>
          </div>

          <Field label="Notes">
            <textarea
              readOnly
              rows={2}
              placeholder="Brief description of this transaction…"
              className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 text-gray-700 bg-white focus:outline-none resize-none placeholder-gray-400"
            />
          </Field>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-2">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Site Balance Preview</p>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { label: "Sent So Far", val: "₹90K", color: "text-blue-600" },
              { label: "This Entry", val: "₹ new", color: "text-gray-400" },
              { label: "New Balance", val: "₹ calc", color: "text-emerald-600" },
            ].map(s => (
              <div key={s.label} className="bg-gray-50 rounded-xl py-2">
                <p className={`text-sm font-bold ${s.color}`}>{s.val}</p>
                <p className="text-[8px] text-gray-400 mt-0.5">{s.label}</p>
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
            <button className="flex-1 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 flex items-center justify-center gap-1.5">
              <Save className="w-3.5 h-3.5" />
              Save Entry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
