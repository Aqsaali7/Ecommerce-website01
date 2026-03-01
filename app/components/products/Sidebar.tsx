import { ChevronUp } from "lucide-react";

export default function Sidebar() {
  const sections = [
    { title: "Category", items: ["Mobile accessory", "Electronics", "Smartphones", "Modern tech"], type: "link" },
    { title: "Brands", items: ["Samsung", "Apple", "Huawei", "Pocco", "Lenovo"], type: "checkbox" },
    { title: "Features", items: ["Metallic", "Plastic cover", "8GB Ram", "Super power"], type: "checkbox" },
  ];

  return (
    <div className="space-y-2">
      {sections.map((section) => (
        <div key={section.title} className="border-t border-gray-200 py-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-gray-800">{section.title}</h3>
            <ChevronUp size={18} className="text-gray-400" />
          </div>
          <ul className="space-y-2">
            {section.items.map((item) => (
              <li key={item} className="flex items-center gap-3">
                {section.type === "checkbox" && (
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                )}
                <span className={`text-sm ${section.type === 'link' ? 'text-gray-600 cursor-pointer hover:text-blue-600' : 'text-gray-700'}`}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
          {section.type === "link" && <button className="text-blue-600 text-sm mt-2">See all</button>}
        </div>
      ))}
      
      {/* Special Range Section */}
      <div className="border-t border-gray-200 py-4">
        <h3 className="font-bold text-gray-800 mb-3">Price range</h3>
        <div className="flex flex-col gap-2">
           <input type="range" className="w-full accent-blue-600" />
           <div className="flex gap-2">
              <input type="number" placeholder="0" className="w-1/2 border rounded p-1 text-sm" />
              <input type="number" placeholder="9999" className="w-1/2 border rounded p-1 text-sm" />
           </div>
           <button className="w-full bg-white border border-gray-300 text-blue-600 py-1.5 rounded-md text-sm font-medium mt-2 shadow-sm">Apply</button>
        </div>
      </div>
    </div>
  );
}