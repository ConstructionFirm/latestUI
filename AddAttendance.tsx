import { useState } from "react";
import { X, Check, ChevronDown, Clock, User, MapPin, Calendar, Save, AlertCircle } from "lucide-react";

const workers = ["Raj Kumar", "Priya Devi", "Suresh Nair", "Meena R.", "Vijay Singh", "Ankit Sharma", "Deepa M."];
const sites = ["Skyline Tower", "Bridge Road", "Harbor Point", "Metro Link"];
const designations = ["Mason", "Labour", "Helper", "Carpenter", "Barmender"];
const statuses = ["Present", "Half Day", "Absent", "Leave"];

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

function Select({ options, value, placeholder }: { options: string[]; value?: string; placeholder: string }) {
  return (
    <div className="relative">
      <select className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 text-gray-700 bg-white appearance-none focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 pr-8">
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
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

export function AddAttendance() {
  const [status, setStatus] = useState("Present");
  const [bulk, setBulk] = useState(false);

  const statusColors: Record<string, string> = {
    Present: "bg-emerald-500",
    "Half Day": "bg-amber-500",
    Absent: "bg-red-500",
    Leave: "bg-gray-400",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-4 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-sm">👷</span>
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Add Attendance</h2>
                <p className="text-[10px] text-blue-100">Mark worker attendance for today</p>
              </div>
            </div>
            <button className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Toggle bulk / single */}
        <div className="px-4 py-2.5 border-b border-gray-50 flex items-center gap-3">
          <span className="text-xs text-gray-500">Mode:</span>
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => setBulk(false)}
              className={`text-[10px] px-2.5 py-1 font-medium transition-colors ${!bulk ? "bg-blue-600 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`}
            >
              Single Entry
            </button>
            <button
              onClick={() => setBulk(true)}
              className={`text-[10px] px-2.5 py-1 font-medium transition-colors ${bulk ? "bg-blue-600 text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`}
            >
              Bulk Entry
            </button>
          </div>
        </div>
      </div>

      {!bulk ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          {/* Status selector */}
          <div>
            <label className="text-xs font-medium text-gray-700 block mb-1.5">
              Status <span className="text-red-400 text-[10px]">*</span>
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {statuses.map(s => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`py-1.5 px-1 rounded-lg text-[10px] font-semibold border-2 transition-all ${
                    status === s
                      ? `border-transparent text-white ${statusColors[s]}`
                      : "border-gray-200 text-gray-500 bg-white hover:bg-gray-50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Worker" required>
              <Select options={workers} placeholder="Select worker" />
            </Field>
            <Field label="Designation">
              <Select options={designations} placeholder="Auto-filled" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Site" required>
              <Select options={sites} placeholder="Select site" />
            </Field>
            <Field label="Date" required>
              <Input type="date" placeholder="07 Apr 2026" icon={Calendar} />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Hours Worked">
              <Input type="number" placeholder="8" icon={Clock} />
            </Field>
            <Field label="Wage/Day (₹)">
              <Input type="number" placeholder="Auto-filled" />
            </Field>
          </div>

          <Field label="Remarks">
            <textarea
              readOnly
              rows={2}
              placeholder="Optional notes…"
              className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 text-gray-700 bg-white focus:outline-none resize-none placeholder-gray-400"
            />
          </Field>

          {/* Calculated pay */}
          <div className="bg-blue-50 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-sm">₹</span>
              </div>
              <div>
                <p className="text-[9px] text-blue-500 font-medium">Calculated Pay</p>
                <p className="text-sm font-bold text-blue-700">₹ — auto</p>
              </div>
            </div>
            <span className="text-[9px] text-blue-400">Based on status & wage</span>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-1">
            <button className="flex-1 py-2 rounded-xl text-xs font-semibold border border-gray-200 text-gray-600 bg-white hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button className="flex-1 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5">
              <Save className="w-3.5 h-3.5" />
              Save Attendance
            </button>
          </div>
        </div>
      ) : (
        /* Bulk entry table */
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-4 py-2.5 border-b border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-xs font-semibold text-gray-700">07 Apr 2026 · Skyline Tower</span>
            </div>
            <button className="text-[10px] text-blue-600 font-medium">+ Add Row</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[10px] min-w-[400px]">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-[9px] uppercase">
                  <th className="px-3 py-2 text-left">Worker</th>
                  <th className="px-3 py-2 text-left">Status</th>
                  <th className="px-3 py-2 text-right">Hrs</th>
                  <th className="px-3 py-2 text-right">Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {workers.slice(0, 5).map((w, i) => {
                  const s = ["Present", "Present", "Half Day", "Absent", "Present"][i];
                  const colors: Record<string, string> = { Present: "text-emerald-600", "Half Day": "text-amber-600", Absent: "text-red-500" };
                  return (
                    <tr key={w} className="hover:bg-gray-50">
                      <td className="px-3 py-2 font-medium text-gray-800">{w}</td>
                      <td className="px-3 py-2">
                        <span className={`font-semibold ${colors[s]}`}>{s}</span>
                      </td>
                      <td className="px-3 py-2 text-right text-gray-500">{s === "Present" ? 8 : s === "Half Day" ? 4 : 0}</td>
                      <td className="px-3 py-2 text-right font-semibold text-gray-800">₹{s === "Present" ? 650 : s === "Half Day" ? 325 : 0}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-blue-50">
                  <td className="px-3 py-2 font-bold text-blue-700 text-[10px]" colSpan={3}>Total Pay</td>
                  <td className="px-3 py-2 text-right font-bold text-blue-700">₹2,275</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="px-4 py-3 border-t border-gray-50">
            <button className="w-full py-2 rounded-xl text-xs font-bold bg-blue-600 text-white flex items-center justify-center gap-1.5">
              <Save className="w-3.5 h-3.5" />
              Submit Bulk Attendance
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
