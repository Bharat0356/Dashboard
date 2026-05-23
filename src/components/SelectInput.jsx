import { ChevronDown } from "./Icons";

export default function SelectInput({ label, placeholder, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-[13px] font-semibold text-gray-700">{label}</label>
      <div className="relative w-full">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className={`w-full h-9 rounded-lg border border-gray-300 pl-3 pr-8 text-[13px] bg-white appearance-none outline-none cursor-pointer transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 ${
            value ? "text-gray-900" : "text-gray-400"
          }`}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map(o => <option key={o} value={o} className="text-gray-900">{o}</option>)}
        </select>
        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
          <ChevronDown />
        </span>
      </div>
    </div>
  );
}