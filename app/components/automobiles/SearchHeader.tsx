import { Grid, List } from 'lucide-react';

export default function SearchHeader() {
  const mobileTags = ["Android", "Huawei", "8GB RAM", "Metallic"];

  return (
    <div className="space-y-4">
      {/* Mobile-Only Quick Filters */}
      <div className="md:hidden flex flex-col gap-3 pt-2">
        <div className="flex overflow-x-auto gap-2 no-scrollbar">
          {mobileTags.map(tag => (
            <span key={tag} className="px-4 py-1.5 bg-white border border-gray-200 rounded-md text-sm whitespace-nowrap text-gray-600">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center px-1 border-y border-gray-200 py-3">
          <span className="text-sm font-bold">Sort: Newest ▾</span>
          <button className="text-blue-600 font-bold text-sm border border-gray-200 px-3 py-1 rounded-md bg-white">
            Filter (3)
          </button>
        </div>
      </div>

      {/* Desktop-Only Toolbar */}
      <div className="hidden md:flex bg-white border border-gray-200 rounded-md p-4 justify-between items-center">
        <p className="text-sm">12,911 items in <span className="font-bold">Mobile accessory</span></p>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-blue-600" checked readOnly /> Verified only
          </label>
          <select className="border border-gray-200 p-2 rounded-md text-sm outline-none bg-white min-w-[120px]">
            <option>Featured</option>
          </select>
          <div className="flex border border-gray-200 rounded-md overflow-hidden">
            <button className="p-2 bg-gray-100 border-r border-gray-200"><Grid size={18}/></button>
            <button className="p-2 bg-white text-gray-400"><List size={18}/></button>
          </div>
        </div>
      </div>
    </div>
  );
}