"use client";
import { Heart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Product {
  id: number;
  title: string;
  price: string;
  oldPrice?: string;
  rating: string;
  image: string;
}

export default function ProductGridCard({ product }: { product: Product }) {
  return (
    <div className="bg-white border border-gray-200 rounded-md p-4 flex flex-col hover:shadow-md transition-shadow group relative">
      {/* Link wrapper for the whole card content */}
      <Link href={`/products/${product.id}`} className="flex flex-col h-full">
        {/* IMAGE SECTION */}
        <div className="h-48 w-full relative mb-4 flex items-center justify-center bg-white">
          <Image 
            src={product.image} 
            alt={product.title}
            fill
            className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <hr className="mb-4 border-gray-100" />

        {/* INFO SECTION */}
        <div className="flex flex-col gap-1 flex-grow">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-gray-900">${product.price}</span>
            {product.oldPrice && (
              <span className="text-gray-400 text-sm line-through">${product.oldPrice}</span>
            )}
          </div>

          <div className="flex items-center gap-1 mb-2">
            <div className="flex text-orange-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={14} 
                  fill={i < Math.floor(Number(product.rating)) ? "currentColor" : "none"} 
                  className={i < Math.floor(Number(product.rating)) ? "text-orange-400" : "text-gray-300"}
                />
              ))}
            </div>
            <span className="text-orange-500 text-xs font-semibold">{product.rating}</span>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed h-10 group-hover:text-blue-600 transition-colors">
            {product.title}
          </p>
        </div>
      </Link>

      {/* Heart Button: Outside the Link so clicking it doesn't navigate away */}
      <button 
        onClick={(e) => {
          e.preventDefault(); 
          e.stopPropagation();
        }}
        className="absolute top-4 right-4 p-2 bg-white border border-gray-200 rounded-md text-gray-400 hover:text-red-500 hover:bg-gray-50 transition-colors shadow-sm z-10"
      >
        <Heart size={18} />
      </button>
    </div>
  );
}