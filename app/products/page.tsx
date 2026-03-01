import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import Sidebar from "@/app/components/products/Sidebar";
import ProductGridCard from "@/app/components/products/ProductGridCard";

// Fixed the import path to match your data folder naming
import { PRODUCT_LISTING, FILTER_CHIPS } from "@/app/data/mockdata";

import { ChevronRight, Grid, List, X } from "lucide-react";

export default function ProductsPage() {
  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      {/* 1. TOP NAVBAR */}
      <Navbar />

      <div className="container mx-auto px-4 py-4">
        {/* 2. BREADCRUMBS */}
        <nav className="flex items-center gap-2 text-gray-500 text-sm mb-5">
          <span className="cursor-pointer hover:text-blue-600">Home</span> 
          <ChevronRight size={14} />
          <span className="cursor-pointer hover:text-blue-600">Electronics</span> 
          <ChevronRight size={14} />
          <span className="text-gray-800 font-medium">Mobile accessory</span>
        </nav>

        <div className="flex gap-6">
          {/* 3. LEFT SIDEBAR (Hidden on mobile) */}
          <div className="w-64 flex-shrink-0 hidden lg:block">
            <Sidebar />
          </div>

          {/* 4. MAIN PRODUCT AREA */}
          <div className="flex-1">
            {/* Top Toolbar */}
            <div className="bg-white border border-gray-200 rounded-md p-4 mb-4 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <p className="text-gray-800">
                  <span className="font-semibold">{PRODUCT_LISTING.length}</span> items in <span className="font-semibold">Mobile accessory</span>
                </p>
                <div className="flex items-center gap-4">
                   <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" className="rounded border-gray-300" /> Verified only
                   </label>
                   <select className="border border-gray-300 rounded px-2 py-1 text-sm outline-none bg-white">
                     <option>Featured</option>
                     <option>Price: Low to High</option>
                   </select>
                   <div className="flex border border-gray-300 rounded overflow-hidden">
                      <button className="p-1.5 bg-gray-100 border-r"><Grid size={18}/></button>
                      <button className="p-1.5 bg-white"><List size={18}/></button>
                   </div>
                </div>
              </div>

              {/* Filter Chips (Tags) */}
              <div className="flex flex-wrap gap-2">
                {FILTER_CHIPS.map(chip => (
                  <div key={chip} className="flex items-center gap-2 px-3 py-1 border border-gray-300 rounded-md text-sm bg-white text-gray-700">
                    {chip} <X size={14} className="cursor-pointer text-gray-400 hover:text-red-500" />
                  </div>
                ))}
                <button className="text-[#0D6EFD] text-sm font-medium ml-2 hover:underline">Clear all filter</button>
              </div>
            </div>

            {/* PRODUCT GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {PRODUCT_LISTING.map((item) => (
                <ProductGridCard key={item.id} product={item} />
              ))}
            </div>

            {/* PAGINATION */}
            <div className="mt-8 flex justify-end">
               <nav className="flex border border-gray-300 rounded-md overflow-hidden bg-white">
                  <button className="px-4 py-2 border-r hover:bg-gray-50 text-sm">1</button>
                  <button className="px-4 py-2 border-r bg-gray-100 font-bold text-sm">2</button>
                  <button className="px-4 py-2 border-r hover:bg-gray-50 text-sm">3</button>
                  <button className="px-4 py-2 hover:bg-gray-50 text-sm text-gray-600">&gt;</button>
               </nav>
            </div>
          </div>
        </div>
      </div>

      {/* 5. FOOTER */}
      <Footer />
    </div>
  );
}