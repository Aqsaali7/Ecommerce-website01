import ProductCard from "@/app/components/ui/ProductCard";
import { RECOMMENDED_ITEMS } from "@/app/data/mockdata";



export default function Recommended() {
  return (
    <section>
      <h3 className="text-2xl font-bold mb-6 text-[#1C1C1C]">Recommended items</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {RECOMMENDED_ITEMS.map((item, idx) => (
          <ProductCard 
            key={idx}
            image={item.image}
            price={item.price}
            name={item.name}
          />
        ))}
      </div>
    </section>
  );
}