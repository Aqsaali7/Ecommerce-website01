"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  User, 
  MessageSquare, 
  Heart, 
  ShoppingCart, 
  Search, 
  Menu 
} from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 w-full">
      {/* Top Header Section */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-[#0D6EFD] p-2 rounded-md">
            <Image 
              src="/assets/logo-white.png" // Ensure you have a white logo icon
              alt="Brand" 
              width={24} 
              height={24} 
            />
          </div>
          <span className="text-[#8CB7F5] text-2xl font-bold tracking-tight">Brand</span>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-2xl border-2 border-[#0D6EFD] rounded-md overflow-hidden">
          <input 
            type="text" 
            placeholder="Search" 
            className="w-full px-4 py-2 outline-none text-sm"
          />
          <select className="border-l border-gray-200 px-3 text-sm bg-white outline-none">
            <option>All category</option>
          </select>
          <button className="bg-[#0D6EFD] text-white px-6 py-2 text-sm font-medium hover:bg-blue-700 transition-colors">
            Search
          </button>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-5">
          <Link href="/profile" className="flex flex-col items-center gap-1 group text-gray-500 hover:text-[#0D6EFD]">
            <User size={20} />
            <span className="text-[12px]">Profile</span>
          </Link>
          <Link href="/messages" className="flex flex-col items-center gap-1 group text-gray-500 hover:text-[#0D6EFD]">
            <MessageSquare size={20} />
            <span className="text-[12px]">Message</span>
          </Link>
          <Link href="/orders" className="flex flex-col items-center gap-1 group text-gray-500 hover:text-[#0D6EFD]">
            <Heart size={20} />
            <span className="text-[12px]">Orders</span>
          </Link>
          
          {/* CART LINK - Connected to your new page */}
          <Link href="/cart" className="flex flex-col items-center gap-1 group text-gray-500 hover:text-[#0D6EFD] relative">
            <div className="relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-[#0D6EFD] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                3
              </span>
            </div>
            <span className="text-[12px]">My cart</span>
          </Link>
        </div>
      </div>

      {/* Secondary Navigation (Categories) */}
      <div className="border-t border-gray-100 hidden lg:block">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between text-sm font-medium text-[#1C1C1C]">
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 hover:text-[#0D6EFD]">
              <Menu size={18} /> All category
            </button>
            <Link href="#" className="hover:text-[#0D6EFD]">Hot offers</Link>
            <Link href="#" className="hover:text-[#0D6EFD]">Gift boxes</Link>
            <Link href="#" className="hover:text-[#0D6EFD]">Projects</Link>
            <Link href="#" className="hover:text-[#0D6EFD]">Menu item</Link>
            <button className="flex items-center gap-1 hover:text-[#0D6EFD]">
              Help <span className="text-[10px]">▼</span>
            </button>
          </div>

          <div className="flex items-center gap-6">
            <button className="flex items-center gap-1">
              English, USD <span className="text-[10px]">▼</span>
            </button>
            <button className="flex items-center gap-2">
              Ship to <Image src="/assets/ship.png" alt="DE" width={20} height={15} /> <span className="text-[10px]">▼</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}