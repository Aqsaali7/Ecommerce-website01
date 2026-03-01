import Image from "next/image";

interface ProductCardProps {
  image: string;
  price: string;
  name: string;
}

export default function ProductCard({ image, price, name }: ProductCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-md p-4 flex flex-col hover:shadow-sm transition-shadow cursor-pointer h-full">
      {/* Product Image Container */}
      <div className="h-40 flex items-center justify-center mb-4">
      <Image
  src={image}
  alt={name}
  width={160}   // example: h-40 = 160px
  height={160}  // match width to keep square
  className="object-contain mix-blend-multiply"
/>
      </div>

      {/* Product Info */}
      <div className="flex flex-col gap-1">
        <span className="text-lg font-bold text-[#1C1C1C]">
          ${price}
        </span>
        <p className="text-gray-500 text-[14px] leading-tight line-clamp-2">
          {name}
        </p>
      </div>
    </div>
  );
}