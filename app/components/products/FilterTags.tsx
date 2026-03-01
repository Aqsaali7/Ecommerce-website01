import { X } from "lucide-react";
import { FILTER_CHIPS } from "@/app/data/mockdata";

export default function FilterTags() {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {FILTER_CHIPS.map((chip) => (
        <div 
          key={chip} 
          className="flex items-center gap-2 px-3 py-1 border border-[#0D6EFD] text-[#0D6EFD] rounded-md text-sm bg-white"
        >
          {chip} 
          <button className="hover:text-blue-800">
            <X size={14} />
          </button>
        </div>
      ))}
      <button className="text-[#0D6EFD] text-sm font-medium hover:underline ml-2">
        Clear all filter
      </button>
    </div>
  );
}