import { X, Package, MapPin, Calendar, Hash, Truck, Save, ChevronDown, ArrowDownToLine, ArrowUpFromLine, ScanBarcode } from "lucide-react";

const sites = ["Skyline Tower", "Bridge Road", "Harbor Point", "Metro Link"];
const materials = ["Cement (OPC 53)", "Steel Rods (12mm)", "Steel Rods (8mm)", "Sand (River)", "Bricks", "Aggregate (20mm)", "Plywood", "Glass", "TMT Bars"];
const units = ["Bags", "Qtl", "CFT", "CUM", "Nos", "Kg", "Tons", "Sq.Ft", "Rmt", "Ltrs"];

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

export function AddMaterial() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-4 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-sm">🧱</span>
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Add Material Entry</h2>
                <p className="text-[10px] text-orange-100">Record material IN or OUT</p>
              </div>
            </div>
            <button className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* IN / OUT toggle */}
        <div className="p-3 border-b border-gray-50">
          <div className="grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-sm">
              <ArrowDownToLine className="w-3.5 h-3.5" />
              IN (Received)
            </button>
            <button className="flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-medium hover:bg-gray-50">
              <ArrowUpFromLine className="w-3.5 h-3.5" />
              OUT (Used / Sold)
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {/* Core details */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest">Entry Details</p>

          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Date" required>
              <Input type="date" placeholder="07 Apr 2026" icon={Calendar} />
            </Field>
            <Field label="Site" required>
              <Select options={sites} placeholder="Select site" />
            </Field>
          </div>

          <Field label="Material" required>
            <div className="relative">
              <Package className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <select className="w-full text-xs border border-gray-200 rounded-lg pl-8 pr-8 py-2 text-gray-700 bg-white appearance-none focus:outline-none focus:border-blue-400">
                <option value="">Select material</option>
                {materials.map(m => <option key={m}>{m}</option>)}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
            </div>
          </Field>

          <div className="grid grid-cols-3 gap-2.5">
            <Field label="Quantity" required>
              <Input type="number" placeholder="e.g. 200" icon={Hash} />
            </Field>
            <Field label="Unit" required>
              <Select options={units} placeholder="Unit" />
            </Field>
            <Field label="Rate (₹)">
              <Input type="number" placeholder="per unit" prefix="₹" />
            </Field>
          </div>

          {/* Calculated amount */}
          <div className="bg-orange-50 rounded-xl p-3 flex items-center justify-between">
            <div>
              <p className="text-[9px] text-orange-500 font-medium">Calculated Amount</p>
              <p className="text-base font-bold text-orange-700">₹ — auto</p>
            </div>
            <span className="text-[9px] text-orange-400">Qty × Rate</span>
          </div>
        </div>

        {/* Supplier / Usage details */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest">Supplier / Usage Info</p>

          <Field label="Party / Supplier Name">
            <Input placeholder="e.g. Shree Cement Ltd." icon={Truck} />
          </Field>

          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Invoice No.">
              <Input placeholder="e.g. INV-2024-009" />
            </Field>
            <Field label="Vehicle No.">
              <Input placeholder="e.g. MH-04-AB-1234" />
            </Field>
          </div>

          <Field label="Remarks">
            <textarea
              readOnly
              rows={2}
              placeholder="Optional notes about this entry…"
              className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 text-gray-700 bg-white focus:outline-none resize-none placeholder-gray-400"
            />
          </Field>
        </div>

        {/* Photo proof */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-2">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest">Proof (optional)</p>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50">
            <ScanBarcode className="w-6 h-6 text-gray-300 flex-shrink-0" />
            <div>
              <p className="text-[10px] font-medium text-gray-500">Upload Bill / Challan Photo</p>
              <p className="text-[9px] text-gray-300">JPG, PNG, PDF · Max 5MB</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex gap-2">
            <button className="flex-1 py-2 rounded-xl text-xs font-semibold border border-gray-200 text-gray-600 bg-white hover:bg-gray-50">
              Cancel
            </button>
            <button className="flex-1 py-2 rounded-xl text-xs font-bold bg-orange-500 text-white hover:bg-orange-600 flex items-center justify-center gap-1.5">
              <Save className="w-3.5 h-3.5" />
              Save Entry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
