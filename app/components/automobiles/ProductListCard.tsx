import { Heart, Star } from 'lucide-react';

export default function ProductListCard({ product }: { product: any }) {
  return (
    <div className="bg-white border border-gray-200 rounded-md p-3 md:p-5 flex flex-col md:flex-row gap-4 md:gap-6 hover:shadow-sm transition-shadow relative">
      {/* Product Image Box */}
      <div className="w-full md:w-48 h-48 flex-shrink-0 flex items-center justify-center border border-gray-100 md:border-gray-200 rounded-md p-4 bg-white">
        <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain" />
      </div>
      
      {/* Product Content */}
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h3 className="text-gray-800 text-sm md:text-base font-medium leading-snug max-w-[85%] md:max-w-none">
            {product.title}
          </h3>
          <button className="p-2 border border-gray-200 rounded-md text-blue-600 hover:bg-blue-50 absolute top-3 right-3 md:static">
            <Heart size={20} />
          </button>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg md:text-xl font-bold">${product.price}</span>
          <span className="text-gray-400 line-through text-xs md:text-sm">${product.oldPrice}</span>
        </div>

        {/* Rating and Meta Data */}
        <div className="flex flex-wrap items-center gap-2 md:gap-4 text-[12px] md:text-sm text-gray-500 my-2">
          <div className="flex text-orange-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill={i < 4 ? "#FF9017" : "none"} stroke="#FF9017" />
            ))}
          </div>
          <span className="text-orange-500 font-medium">{product.rating}</span>
          <span>• {product.orders} orders</span>
          <span className="text-green-500 font-medium ml-auto md:ml-0">Free Shipping</span>
        </div>

        {/* Description: Hidden on mobile to match common compact UI */}
        <p className="text-gray-500 text-sm leading-relaxed mb-4 hidden md:line-clamp-2">
          {product.description}
        </p>

        <button className="text-blue-600 font-bold text-sm hover:underline">
          View details
        </button>
      </div>
    </div>
  );
}