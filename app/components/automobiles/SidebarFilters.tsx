export default function SidebarFilters() {
  const categories = ["Mobile accessory", "Electronics", "Smartphones", "Modern tech"];
  const brands = ["Samsung", "Apple", "Huawei", "Pocco", "Lenovo"];

  return (
    <div className="w-64 space-y-2">
      {/* Category Section */}
      <div className="border-t border-gray-200 py-4 first:border-0">
        <h4 className="font-bold text-sm mb-3 flex justify-between items-center">
          Category <span className="text-gray-400 text-[10px]">▲</span>
        </h4>
        <ul className="space-y-2 text-sm text-gray-600">
          {categories.map((cat, i) => (
            <li key={cat} className={`${i === 0 ? "text-blue-600 font-medium" : ""} cursor-pointer hover:text-blue-600`}>
              {cat}
            </li>
          ))}
          <li className="text-blue-600 cursor-pointer pt-1">See all</li>
        </ul>
      </div>

      {/* Brands Section */}
      <div className="border-t border-gray-200 py-4">
        <h4 className="font-bold text-sm mb-3 flex justify-between items-center">
          Brands <span className="text-gray-400 text-[10px]">▲</span>
        </h4>
        <div className="space-y-2">
          {brands.map(brand => (
            <label key={brand} className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 accent-blue-600" />
              {brand}
            </label>
          ))}
          <p className="text-blue-600 text-sm cursor-pointer pt-1">See all</p>
        </div>
      </div>

      {/* Price Range Section */}
      <div className="border-t border-gray-200 py-4">
        <h4 className="font-bold text-sm mb-3 flex justify-between items-center">
          Price range <span className="text-gray-400 text-[10px]">▲</span>
        </h4>
        <div className="space-y-3">
          <input type="range" className="w-full h-1 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
          <div className="flex gap-2">
            <div>
              <p className="text-xs text-gray-500 mb-1">Min</p>
              <input type="number" placeholder="0" className="w-full border border-gray-200 p-2 rounded-md text-sm outline-none" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Max</p>
              <input type="number" placeholder="999999" className="w-full border border-gray-200 p-2 rounded-md text-sm outline-none" />
            </div>
          </div>
          <button className="w-full bg-white border border-gray-200 py-2 rounded-md text-blue-600 font-bold text-sm shadow-sm hover:bg-gray-50">
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}