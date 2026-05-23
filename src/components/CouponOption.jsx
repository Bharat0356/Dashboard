export default function CouponOption({ code, desc, selected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className={`flex items-center justify-between p-3 rounded-lg cursor-pointer border-2 transition-all mb-2 ${
        selected ? "border-blue-600 bg-blue-50/40" : "border-gray-200 bg-white hover:border-gray-300"
      }`}
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-[13px] font-bold text-gray-900 tracking-wide">{code}</span>
        <span className="text-xs text-gray-500">{desc}</span>
      </div>
      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
        selected ? "border-blue-600 bg-blue-600" : "border-gray-300 bg-white"
      }`}>
        {selected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
      </div>
    </div>
  );
}