export default function FormInput({ label, placeholder, value, onChange, type = "text", optional = false }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-[13px] font-semibold text-gray-700">
        {label}{optional && <span className="text-gray-400 font-normal"> (Optional)</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="h-9 w-full rounded-lg border border-gray-300 px-3 text-[13px] text-gray-900 outline-none bg-white transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 placeholder-gray-400"
      />
    </div>
  );
}