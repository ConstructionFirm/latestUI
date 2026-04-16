import { X, User, Phone, MapPin, Briefcase, DollarSign, Camera, Save, ChevronDown } from "lucide-react";

const sites = ["Skyline Tower", "Bridge Road", "Harbor Point", "Metro Link"];
const designations = ["Mason", "Labour", "Helper", "Carpenter", "Barmender", "Supervisor", "Engineer"];

function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-gray-700 flex items-center gap-1">
        {label}
        {required && <span className="text-red-400 text-[10px]">*</span>}
        {hint && <span className="text-[9px] text-gray-400 font-normal ml-1">({hint})</span>}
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

export function AddWorker() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      {/* Header card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-4 overflow-hidden">
        <div className="bg-gradient-to-r from-violet-600 to-violet-500 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-sm">👥</span>
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Add Worker</h2>
                <p className="text-[10px] text-violet-100">Register a new site worker</p>
              </div>
            </div>
            <button className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
        {/* Photo upload */}
        <div className="flex items-center gap-3 pb-3 border-b border-gray-50">
          <div className="w-14 h-14 rounded-2xl bg-gray-100 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-0.5 cursor-pointer hover:bg-gray-50 flex-shrink-0">
            <Camera className="w-5 h-5 text-gray-300" />
            <span className="text-[8px] text-gray-400">Photo</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-700">Worker Photo</p>
            <p className="text-[9px] text-gray-400 mt-0.5">Optional · JPG, PNG · Max 2MB</p>
            <button className="mt-1 text-[9px] text-violet-600 font-medium border border-violet-200 rounded px-1.5 py-0.5 hover:bg-violet-50">
              Upload Photo
            </button>
          </div>
        </div>

        {/* Personal info */}
        <div>
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Personal Information</p>
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <Field label="First Name" required>
                <Input placeholder="e.g. Raj" icon={User} />
              </Field>
              <Field label="Last Name" required>
                <Input placeholder="e.g. Kumar" />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Field label="Phone Number">
                <Input type="tel" placeholder="9876543210" icon={Phone} />
              </Field>
              <Field label="Gender" required>
                <Select options={["Male", "Female", "Other"]} placeholder="Select" />
              </Field>
            </div>
            <Field label="Address">
              <Input placeholder="Village / City, State" icon={MapPin} />
            </Field>
          </div>
        </div>

        {/* Work info */}
        <div>
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Work Information</p>
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <Field label="Designation" required>
                <Select options={designations} placeholder="Select role" />
              </Field>
              <Field label="Assigned Site">
                <Select options={sites} placeholder="Select site" />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Field label="Daily Wage (₹)" required hint="per day">
                <Input type="number" placeholder="650" prefix="₹" />
              </Field>
              <Field label="Join Date">
                <Input type="date" placeholder="07 Apr 2026" />
              </Field>
            </div>
          </div>
        </div>

        {/* ID proof */}
        <div>
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Identity Proof</p>
          <div className="grid grid-cols-2 gap-2.5">
            <Field label="ID Type">
              <Select options={["Aadhaar", "PAN Card", "Voter ID", "Driving License"]} placeholder="Select type" />
            </Field>
            <Field label="ID Number">
              <Input placeholder="e.g. XXXX-XXXX-XXXX" />
            </Field>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center justify-between bg-emerald-50 rounded-xl px-3 py-2.5">
          <div>
            <p className="text-xs font-semibold text-gray-700">Worker Status</p>
            <p className="text-[9px] text-gray-400">Active by default</p>
          </div>
          <div className="w-9 h-5 bg-emerald-500 rounded-full flex items-center justify-end pr-0.5 cursor-pointer">
            <div className="w-4 h-4 bg-white rounded-full shadow" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <button className="flex-1 py-2 rounded-xl text-xs font-semibold border border-gray-200 text-gray-600 bg-white hover:bg-gray-50">
            Cancel
          </button>
          <button className="flex-1 py-2 rounded-xl text-xs font-bold bg-violet-600 text-white hover:bg-violet-700 flex items-center justify-center gap-1.5">
            <Save className="w-3.5 h-3.5" />
            Register Worker
          </button>
        </div>
      </div>
    </div>
  );
}
