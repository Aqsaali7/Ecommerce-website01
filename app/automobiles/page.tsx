
import SidebarFilters from "@/app/components/automobiles/SidebarFilters";
import ProductListCard from "@/app/components/automobiles/ProductListCard";
import Breadcrumbs from "@/app/components/automobiles/Breadcrumbs";
import SearchHeader from "@/app/components/automobiles/SearchHeader";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";

// Mock data based on the second image provided
const AUTOMOBILE_PRODUCTS = Array(6).fill({
  image: "/assets/phone-red.png", // Replace with your actual image paths
  title: "Canon Cmera EOS 2000, Black 10x zoom",
  price: "998.00",
  oldPrice: "1128.00",
  rating: 7.5,
  orders: "154",
  description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit."
});

export default function AutomobilesPage() {
  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4">
        <Breadcrumbs />
        
        <div className="flex flex-col md:flex-row gap-6 pb-10">
          {/* Sidebar: Desktop Only */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <SidebarFilters />
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 space-y-4">
            <SearchHeader />

            {/* Product List: Responsive Cards */}
            <div className="flex flex-col gap-3 md:gap-4">
              {AUTOMOBILE_PRODUCTS.map((product, i) => (
                <ProductListCard key={i} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-end pt-4">
              <div className="flex border border-gray-200 bg-white rounded-md overflow-hidden text-sm">
                <button className="p-3 border-r border-gray-200 hover:bg-gray-50">⟨</button>
                <button className="p-3 border-r border-gray-200 bg-gray-100 font-bold">1</button>
                <button className="p-3 border-r border-gray-200 hover:bg-gray-50">2</button>
                <button className="p-3 border-r border-gray-200 hover:bg-gray-50">3</button>
                <button className="p-3 hover:bg-gray-50">⟩</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}