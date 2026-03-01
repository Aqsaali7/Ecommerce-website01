"use client";

import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import { PRODUCT_LISTING } from "@/app/data/mockdata";
import { 
  Check, MessageSquare, ShoppingBag, Star, 
  Globe, Shield, Heart, ChevronRight 
} from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const params = useParams();
  const product = PRODUCT_LISTING.find(p => p.id === Number(params.id)) || PRODUCT_LISTING[0];

  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-4">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-gray-400 text-sm mb-5">
          <span>Home</span> <ChevronRight size={14} />
          <span>Clothings</span> <ChevronRight size={14} />
          <span>Men's wear</span> <ChevronRight size={14} />
          <span className="text-gray-600">Summer clothing</span>
        </nav>

        {/* WHITE MAIN CARD (TOP SECTION) */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col lg:flex-row gap-8 shadow-sm">
          
          {/* Left: Image Gallery */}
          <div className="flex-1 max-w-md">
            <div className="border border-gray-200 rounded-lg p-10 flex justify-center mb-4 bg-white">
              <Image src={product.image} alt={product.title} width={340} height={340} className="object-contain" />
            </div>
            <div className="grid grid-cols-6 gap-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className={`aspect-square border rounded-md p-1 cursor-pointer flex items-center justify-center ${i === 0 ? 'border-gray-800' : 'border-gray-200'}`}>
                  <Image src={product.image} alt="thumb" width={40} height={40} className="object-contain opacity-60" />
                </div>
              ))}
            </div>
          </div>

          {/* Middle: Main Info */}
          <div className="flex-[1.5]">
            <div className="flex items-center gap-1 text-[#00B517] mb-2">
              <Check size={16} /> <span className="text-sm">In stock</span>
            </div>
            <h1 className="text-xl font-semibold text-[#1C1C1C] mb-3 leading-tight">
              Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle
            </h1>
            
            {/* Rating & Stats Row */}
            <div className="flex items-center gap-4 mb-4 text-sm">
              <div className="flex items-center gap-1 text-[#FF9017]">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="none" className="text-gray-300"/>
                <span className="ml-1 font-bold">9.3</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <MessageSquare size={16} /> 32 reviews
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <ShoppingBag size={16} /> 154 sold
              </div>
            </div>

            {/* Price Tiers (Exact Match to Image) */}
            <div className="bg-[#FFF0DF] p-3 flex gap-0 mb-5 border-l-4 border-[#FF9017]">
              <div className="flex-1 px-4 border-r border-gray-300">
                <p className="text-[#FA3434] font-bold text-xl">$98.00</p>
                <p className="text-xs text-gray-500">50-100 pcs</p>
              </div>
              <div className="flex-1 px-4 border-r border-gray-300">
                <p className="font-bold text-xl text-[#1C1C1C]">$90.00</p>
                <p className="text-xs text-gray-500">100-700 pcs</p>
              </div>
              <div className="flex-1 px-4">
                <p className="font-bold text-xl text-[#1C1C1C]">$78.00</p>
                <p className="text-xs text-gray-500">700+ pcs</p>
              </div>
            </div>

            {/* Details Table List */}
            <div className="space-y-4 text-sm mb-6">
              {[
                ["Price:", "Negotiable"],
                ["Type:", "Classic shoes"],
                ["Material:", "Plastic material"],
                ["Design:", "Modern nice"],
                ["Customization:", "Customized logo and design custom packages"],
                ["Protection:", "Refund Policy"],
                ["Warranty:", "2 years full warranty"],
              ].map(([label, val]) => (
                <div key={label} className="grid grid-cols-3 border-b border-gray-50 pb-2">
                  <span className="text-gray-400">{label}</span>
                  <span className="col-span-2 text-gray-600">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Supplier Card */}
          <div className="w-full lg:w-72">
            <div className="border border-gray-200 rounded-lg p-4 bg-white">
              <div className="flex gap-3 mb-4">
                <div className="w-12 h-12 bg-[#C6F3F1] rounded-md flex items-center justify-center font-bold text-[#4CA7A7] text-xl">R</div>
                <div>
                  <p className="text-sm">Supplier</p>
                  <p className="text-sm font-medium">Guanjoi Trading LLC</p>
                </div>
              </div>
              <hr className="mb-4" />
              <div className="space-y-3 text-sm text-gray-500 mb-6">
                <div className="flex items-center gap-3"><Globe size={18}/> Germany, Berlin</div>
                <div className="flex items-center gap-3"><Shield size={18}/> Verified Seller</div>
                <div className="flex items-center gap-3"><Globe size={18}/> Worldwide shipping</div>
              </div>
              <button className="w-full bg-[#0D6EFD] text-white py-2 rounded-md mb-2 font-medium">Send inquiry</button>
              <button className="w-full border border-gray-200 text-[#0D6EFD] py-2 rounded-md font-medium">Seller's profile</button>
              <button className="w-full mt-4 flex items-center justify-center gap-2 text-[#0D6EFD] text-sm font-medium">
                <Heart size={16}/> Save for later
              </button>
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: TABS & SIDEBAR */}
        <div className="mt-6 flex flex-col lg:flex-row gap-6">
          <div className="flex-1 bg-white border border-gray-200 rounded-lg">
            <div className="flex border-b border-gray-200 overflow-x-auto">
              {['Description', 'Reviews', 'Shipping', 'About seller'].map((tab, i) => (
                <button key={tab} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${i === 0 ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-400'}`}>
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
              </p>
              {/* Specs Table from Image */}
              <table className="w-full max-w-lg border border-gray-200 text-sm">
                <tbody>
                  {[["Model", "#8786867"], ["Style", "Classic style"], ["Certificate", "ISO-898921212"], ["Size", "34mm x 450mm x 19mm"], ["Memory", "36GB RAM"]].map(([l, v], i) => (
                    <tr key={l} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="p-3 border-r border-gray-200 text-gray-400 w-1/3">{l}</td>
                      <td className="p-3 text-gray-600">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-6 space-y-2">
                {['Some great feature name here', 'Lorem ipsum dolor sit amet, consectetur', 'Duis aute irure dolor in reprehenderit'].map(text => (
                  <div key={text} className="flex items-center gap-3 text-sm text-gray-500">
                    <Check size={16} className="text-gray-400"/> {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Sidebar: You May Like */}
          <div className="w-full lg:w-72 space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-sm mb-4">You may like</h3>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-16 h-16 border rounded p-1 flex-shrink-0">
                      <Image src={product.image} alt="side" width={60} height={60} className="object-contain" />
                    </div>
                    <div>
                      <p className="text-xs font-medium line-clamp-2">Men Blazers Sets Elegant Formal</p>
                      <p className="text-xs text-gray-400 mt-1">$7.00 – $99.50</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: RELATED PRODUCTS GRID */}
        <div className="mt-8 bg-white border border-gray-200 rounded-lg p-5">
          <h3 className="font-bold text-lg mb-5">Related products</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {PRODUCT_LISTING.slice(0, 6).map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="aspect-square bg-[#EEEEEE] rounded-md flex items-center justify-center p-4 mb-3">
                  <Image src={item.image} alt="rel" width={100} height={100} className="object-contain" />
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 group-hover:text-blue-600">{item.title}</p>
                <p className="text-sm text-gray-400 mt-1">${item.price} - $40.00</p>
              </div>
            ))}
          </div>
        </div>

        {/* BLUE DISCOUNT BANNER */}
        <div className="mt-6 bg-[#0067FF] rounded-lg p-6 flex justify-between items-center text-white">
          <div>
            <h3 className="text-xl font-bold">Super discount on more than 100 USD</h3>
            <p className="text-sm opacity-80">Have you ever finally just write dummy info</p>
          </div>
          <button className="bg-[#FF9017] px-5 py-2 rounded-md font-bold text-sm hover:bg-orange-600 transition-colors">Shop now</button>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}