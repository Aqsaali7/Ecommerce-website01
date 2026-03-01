import Link from 'next/link';
import { NAV_CATEGORIES } from "@/app/data/mockdata";

export default function Hero() {
  return (
    <div className="bg-white  rounded-md p-4 flex gap-4 h-[400px]">
      <ul className="w-60 space-y-1">
        {NAV_CATEGORIES.map(cat => (
          <li key={cat}>
           <Link 
  href={
    cat === "Automobiles" ? "/automobiles" : 
    
    cat.toLowerCase().includes("mobile") || cat.toLowerCase().includes("tech") 
      ? "/products" 
      : "#"
  }
  className="block px-3 py-2 hover:bg-blue-50 hover:font-bold rounded-md cursor-pointer text-gray-600 transition-all text-sm"
>
  {cat}
</Link>
          </li>
        ))}
      </ul>

      {/* Main Banner */}
      <div className="flex-1 bg-[#E3F0FF] rounded-md p-10 relative overflow-hidden bg-[url('/assets/hero-bg.png')] bg-cover">
        <h3 className="text-2xl mb-1 text-[#1C1C1C]">Latest trending</h3>
        <h2 className="text-3xl font-bold mb-5 text-[#1C1C1C]">Electronic items</h2>
        <button className="bg-white text-black px-4 py-2 rounded-md font-semibold shadow-sm hover:bg-gray-50">
          Learn more
        </button>
      </div>

      {/* Right Action Sidebar */}
      <div className="w-52 flex flex-col gap-3">
        <div className="bg-[#E3F0FF] p-3 rounded-md">
          <div className="flex items-center gap-2 mb-3">
             <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center font-bold text-blue-600">U</div>
             <p className="text-sm text-[#1C1C1C]">Hi, user<br/><span className="text-xs text-gray-500">let's get started</span></p>
          </div>
          <button className="w-full bg-[#0D6EFD] text-white py-2 rounded-md text-sm mb-2 hover:bg-blue-700">
            Join now
          </button>
          <button className="w-full bg-white text-[#0D6EFD] py-2 rounded-md text-sm border border-gray-200 hover:bg-gray-50">
            Log in
          </button>
        </div>
        <div className="bg-[#F38332] p-4 rounded-md text-white text-[13px] leading-tight cursor-pointer hover:bg-orange-600 transition-colors">
          Get US $10 off with a new supplier
        </div>
        <div className="bg-[#55BDC3] p-4 rounded-md text-white text-[13px] leading-tight cursor-pointer hover:bg-teal-600 transition-colors">
          Send quotes with supplier preferences
        </div>
      </div>
    </div>
  );
}