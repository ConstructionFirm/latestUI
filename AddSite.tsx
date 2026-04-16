import { X, MapPin, Phone, User, Calendar, Building2, FileText, Save, ChevronDown, Plus, Trash2 } from "lucide-react";

const supervisors = ["Arvind K.", "Suresh M.", "Rajesh P.", "Mohan S.", "Deepak T."];
const engineers = ["Ankit Sharma", "Priya Devi", "Vijay Singh", "Meena R."];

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

export function AddSite() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-4 overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-sm">🏗️</span>
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Add New Site</h2>
                <p className="text-[10px] text-emerald-100">Register a construction site</p>
              </div>
            </div>
            <button className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {/* Basic details */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest">Site Details</p>

          <Field label="Site Name" required>
            <Input placeholder="e.g. Skyline Tower Phase 2" icon={Building2} />
          </Field>

          <Field label="Site Address" required>
            <Input placeholder="Street, Area, City" icon={MapPin} />
          </Field>

          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Start Date" required>
              <Input type="date" placeholder="07 Apr 2026" icon={Calendar} />
            </Field>
            <Field label="Expected End Date">
              <Input type="date" placeholder="31 Dec 2026" icon={Calendar} />
            </Field>
          </div>

          <Field label="Site Phone">
            <Input type="tel" placeholder="Site contact number" icon={Phone} />
          </Field>

          <Field label="Description">
            <textarea
              readOnly
              rows={2}
              placeholder="Brief project description…"
              className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 text-gray-700 bg-white focus:outline-none resize-none placeholder-gray-400"
            />
          </Field>
        </div>

        {/* Team assignment */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest">Team Assignment</p>

          <Field label="Supervisor" required>
            <Select options={supervisors} placeholder="Select supervisor" />
          </Field>

          <div>
            <label className="text-xs font-medium text-gray-700 block mb-1">
              Engineers <span className="text-[9px] text-gray-400 font-normal">(optional, multi-select)</span>
            </label>
            <div className="border border-gray-200 rounded-lg p-2 min-h-[50px] bg-white">
              <div className="flex flex-wrap gap-1 mb-1.5">
                {engineers.slice(0, 2).map(e => (
                  <span key={e} className="flex items-center gap-1 text-[9px] bg-blue-100 text-blue-700 rounded-full px-2 py-0.5 font-medium">
                    {e}
                    <button className="text-blue-400 hover:text-blue-600"><X className="w-2.5 h-2.5" /></button>
                  </span>
                ))}
              </div>
              <input
                readOnly
                className="text-xs text-gray-400 placeholder-gray-300 outline-none bg-transparent w-full"
                placeholder="+ Add engineer…"
              />
            </div>
          </div>
        </div>

        {/* Budget & documents */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest">Budget & Documents</p>
          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Budget (₹)" >
              <Input type="number" placeholder="e.g. 5000000" />
            </Field>
            <Field label="Contract Type">
              <Select options={["Labour Contract", "Material Contract", "Full Contract", "Self"]} placeholder="Select" />
            </Field>
          </div>

          {/* File upload area */}
          <div>
            <label className="text-xs font-medium text-gray-700 block mb-1.5">
              Site Documents <span className="text-[9px] text-gray-400 font-normal">(optional)</span>
            </label>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-3 flex flex-col items-center gap-1 bg-gray-50 hover:bg-white transition-colors cursor-pointer">
              <FileText className="w-5 h-5 text-gray-300" />
              <p className="text-[10px] text-gray-400 font-medium">Click or drag files here</p>
              <p className="text-[9px] text-gray-300">PDF, JPG, PNG — Max 5MB</p>
            </div>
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
              Create Site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
