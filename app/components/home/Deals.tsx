import { DEALS } from "@/app/data/mockdata";
import Image from "next/image";

export default function Deals() {
    return (
        <section className="bg-white  rounded-md flex overflow-hidden">
            <div className="p-5">
                <h3 className="text-lg font-bold">Deals and offers</h3>
                <p className="text-gray-400 text-sm mb-4">Hygiene equipments</p>
                <div className="flex gap-2">
                    {['04', '13', '34', '56'].map((t, i) => (
                        <div key={i} className="bg-[#494949] text-white w-12 py-2 rounded-md text-center">
                            <p className="font-bold">{t}</p>
                            <p className="text-[10px] opacity-70">{['Days', 'Hour', 'Min', 'Sec'][i]}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex-1 grid grid-cols-5">
                {DEALS.map((deal) => (
                    <div key={deal.id} className="  p-4 flex flex-col items-center justify-center hover:bg-gray-50 cursor-pointer">
                        <Image
                            src={deal.image}
                            alt={deal.name}
                            width={140}  
                            height={128}  
                            className="object-contain mb-3"
                        />
                        <p className="text-sm text-gray-700 mb-2">{deal.name}</p>
                        <span className="bg-[#FFE3E3] text-[#EB001B] px-3 py-1 rounded-full text-xs font-bold">{deal.discount}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}