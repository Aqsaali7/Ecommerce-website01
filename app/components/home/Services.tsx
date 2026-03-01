import { SERVICES, REGIONS } from "@/app/data/mockdata";
import { Search, Box, Send, ShieldCheck } from 'lucide-react';
import Image from "next/image";

const icons = [Search, Box, Send, ShieldCheck];

export default function Services() {
  return (
    <div className="space-y-12">
      {/* Extra Services Section */}
      <section>
        <h3 className="text-2xl font-bold mb-6 text-[#1C1C1C]">Our extra services</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = icons[idx];
            return (
              <div key={idx} className="bg-white border border-gray-200 rounded-md overflow-hidden group">
                {/* Image background area */}
                <div className="h-32 bg-gray-900 relative">
                  <Image
                    src={service.bg}
                    alt={service.title}
                    width={256}   
                    height={128} 
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                  />
                </div>
                {/* Content area with overlapping icon */}
                <div className="p-4 relative pt-6">
                  <div className="absolute -top-7 right-5 bg-[#D1E7FF] p-3 rounded-full border-4 border-white">
                    <Icon size={20} className="text-[#1C1C1C]" />
                  </div>
                  <p className="font-medium text-[16px] leading-tight pr-12 text-[#1C1C1C]">
                    {service.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Suppliers by Region Section */}
      <section>
        <h3 className="text-2xl font-bold mb-6 text-[#1C1C1C]">Suppliers by region</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-6">
          {REGIONS.map((region, idx) => (
            <div key={idx} className="flex items-center gap-3 group cursor-pointer">
              <span className="text-2xl filter grayscale group-hover:grayscale-0 transition-all">
                {region.flag}
              </span>
              <div className="flex flex-col">
                <span className="text-[14px] text-[#1C1C1C] leading-none mb-1">
                  {region.name}
                </span>
                <span className="text-[12px] text-gray-400 leading-none">
                  {region.domain}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}