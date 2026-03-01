import Image from "next/image";

interface Item { name: string; price: string; image: string; }

export default function CategoryGrid({ title, banner, items }: { title: string, banner: string, items: Item[] }) {
    return (
        <section className="bg-white border border-gray-200 rounded-md overflow-hidden flex h-[257px]">
            {/* Banner Sidebar */}
            <div className="w-[280px] p-5 bg-cover bg-center flex flex-col justify-between bg-[url('/assets/banner.png')] ">
                <div>
                    <h3 className="text-xl font-bold leading-tight mb-4 w-40">{title}</h3>
                    <button className="bg-white text-black px-4 py-2 rounded-md font-semibold text-sm shadow-sm hover:bg-gray-100">
                        Source now
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="flex-1 grid grid-cols-4 grid-rows-2">
                {items.map((item, idx) => (
                    <div key={idx} className="border-l border-b border-gray-100 p-4 flex justify-between hover:bg-gray-50 cursor-pointer">
                        <div className="flex flex-col justify-between">
                            <span className="text-sm font-medium text-gray-800">{item.name}</span>
                            <span className="text-xs text-gray-400">From <br /> USD {item.price}</span>
                        </div>
                        <Image
                            src={item.image}
                            alt={item.name}
                            width={64}   
                            height={64}  
                            className="object-contain self-end"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}