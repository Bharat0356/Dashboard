import { SearchIcon, UpgradeIcon, PlusIcon, UserIcon, MenuIcon } from "./Icons";

export default function Navbar() {
  return (
    <nav className="h-14 bg-white border-b border-gray-200 flex items-center px-5 gap-3 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-2.5 h-9 w-60 md:w-80 bg-white transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
        <span className="text-gray-400"><SearchIcon /></span>
        <input
          placeholder="Find influencers to collaborate with"
          className="border-none outline-none text-[13px] text-gray-700 bg-transparent w-full placeholder-gray-400"
        />
      </div>

      <div className="flex-1" />

      <button className="flex items-center gap-1.5 bg-amber-50/60 border border-amber-200 hover:bg-amber-50 rounded-lg px-3 h-9 text-[13px] font-semibold text-amber-700 transition-colors">
        <UpgradeIcon />
        <span className="hidden sm:inline">Upgrade</span>
      </button>

      <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 rounded-lg px-3 h-9 text-[13px] font-semibold text-white shadow-sm transition-colors">
        <PlusIcon />
        <span>Create Campaign</span>
      </button>

      <div className="flex items-center gap-1.5 border border-gray-200 rounded-lg p-1.5 hover:bg-gray-50 transition-colors cursor-pointer">
        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
          <UserIcon />
        </div>
        <MenuIcon />
      </div>
    </nav>
  );
}