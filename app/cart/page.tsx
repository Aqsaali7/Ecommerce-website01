"use client";

import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
// Add ShoppingCart inside the curly braces
import { ShoppingCart, ChevronLeft, ShieldCheck, MessageCircle, Truck } from "lucide-react";

export default function CartPage() {
  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      <Navbar />

      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-[#1C1C1C] mb-6">My cart (3)</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* LEFT: CART ITEMS LIST */}
          <div className="flex-1">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              {[1, 2, 3].map((item, idx) => (
                <div key={idx} className={`flex flex-col md:flex-row gap-4 py-4 ${idx !== 2 ? 'border-b border-gray-100' : ''}`}>
                  <div className="w-24 h-24 border border-gray-200 rounded-md p-2 flex-shrink-0 flex items-center justify-center">
                    <Image src="/assets/tshirt.png" alt="product" width={70} height={70} className="object-contain" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-[#1C1C1C]">T-shirts with multiple colors, for men and lady</h3>
                        <p className="text-sm text-gray-400 mt-1">Size: medium, Color: blue, Material: Plastic</p>
                        <p className="text-sm text-gray-400">Seller: Artel Market</p>
                      </div>
                      <p className="font-semibold text-[#1C1C1C]">$78.99</p>
                    </div>
                    <div className="flex items-center gap-4 mt-4">
                      <button className="text-[#FA3434] text-sm border border-gray-200 px-3 py-1 rounded-md hover:bg-red-50">Remove</button>
                      <button className="text-[#0D6EFD] text-sm border border-gray-200 px-3 py-1 rounded-md hover:bg-blue-50">Save for later</button>
                      <div className="ml-auto flex items-center gap-2 border border-gray-200 rounded-md px-2 py-1">
                        <span className="text-xs text-gray-500">Qty:</span>
                        <select className="text-sm outline-none bg-transparent">
                          <option>9</option>
                          <option>1</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-between items-center mt-6">
                <Link href="/products" className="bg-[#0D6EFD] text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium">
                  <ChevronLeft size={18} /> Back to shop
                </Link>
                <button className="text-[#0D6EFD] border border-gray-200 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50">
                  Remove all
                </button>
              </div>
            </div>

            {/* FEATURES BAR */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500"><ShieldCheck /></div>
                <div>
                  <p className="text-sm font-medium">Secure payment</p>
                  <p className="text-xs text-gray-400">Have you ever finally just</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500"><MessageCircle /></div>
                <div>
                  <p className="text-sm font-medium">Customer support</p>
                  <p className="text-xs text-gray-400">Have you ever finally just</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500"><Truck /></div>
                <div>
                  <p className="text-sm font-medium">Free delivery</p>
                  <p className="text-xs text-gray-400">Have you ever finally just</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: SUMMARY SECTION */}
          <div className="w-full lg:w-80 flex flex-col gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="text-sm text-gray-600 mb-2">Have a coupon?</p>
              <div className="flex border border-gray-200 rounded-md overflow-hidden">
                <input type="text" placeholder="Add coupon" className="px-3 py-2 text-sm w-full outline-none" />
                <button className="text-[#0D6EFD] font-medium px-4 border-l border-gray-200 hover:bg-gray-50">Apply</button>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
              <div className="space-y-3 text-gray-600 border-b border-gray-100 pb-4 mb-4">
                <div className="flex justify-between"><span>Subtotal:</span> <span>$1403.97</span></div>
                <div className="flex justify-between"><span>Discount:</span> <span className="text-[#FA3434]">- $60.00</span></div>
                <div className="flex justify-between"><span>Tax:</span> <span className="text-[#00B517]">+ $14.00</span></div>
              </div>
              <div className="flex justify-between font-bold text-lg text-[#1C1C1C] mb-5">
                <span>Total:</span> <span>$1357.97</span>
              </div>
              <button className="w-full bg-[#00B517] text-white py-3 rounded-md font-bold text-lg hover:bg-green-600 transition-colors">
                Checkout
              </button>
              <div className="flex justify-center gap-2 mt-4 opacity-60">
                <Image src="/assets/iphone-12.png" alt="payments" width={180} height={30} />
              </div>
            </div>
          </div>
        </div>

       {/* SAVED FOR LATER SECTION */}
<div className="mt-10">
  <h2 className="text-xl font-bold mb-5 text-[#1C1C1C]">Saved for later</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="bg-white border border-gray-200 rounded-md p-4 flex flex-col hover:shadow-sm transition-shadow">
        {/* Image Container with light gray background */}
        <div className="bg-[#EEEEEE] rounded-md flex items-center justify-center p-6 mb-3 aspect-square">
          <Image 
            src="/assets/iphone-14.png" 
            alt="saved product" 
            width={140} 
            height={140} 
            className="object-contain" 
          />
        </div>
        
        {/* Price and Title */}
        <p className="font-bold text-lg text-[#1C1C1C]">$99.50</p>
        <p className="text-sm text-gray-500 mt-1 mb-4 leading-relaxed line-clamp-2">
          GoPro HERO6 4K Action Camera - Black
        </p>
        
        {/* Button with ShoppingCart Icon */}
        <button className="mt-auto border border-gray-200 text-[#0D6EFD] py-2 rounded-md font-medium text-sm flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors">
          <ShoppingCart size={16} /> 
          Move to cart
        </button>
      </div>
    ))}
  </div>
</div>

        {/* BLUE PROMO BANNER */}
        <div className="mt-10 bg-[#0067FF] rounded-lg p-6 flex justify-between items-center text-white">
          <div>
            <h3 className="text-xl font-bold">Super discount on more than 100 USD</h3>
            <p className="text-sm opacity-80">Have you ever finally just write dummy info</p>
          </div>
          <button className="bg-[#FF9017] px-5 py-2 rounded-md font-bold text-sm">Shop now</button>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}