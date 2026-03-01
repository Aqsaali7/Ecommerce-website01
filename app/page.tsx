import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import Hero from "@/app/components/home/Hero";
import Deals from "@/app/components/home/Deals";
import CategoryGrid from "@/app/components/home/CategoryGrid";
import RFQForm from "@/app/components/home/RFQForm";
import Recommended from "@/app/components/home/Recomended";
import Services from "@/app/components/home/Services";
import { HOME_OUTDOOR_ITEMS, ELECTRONICS_ITEMS } from "@/app/data/mockdata";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-5 space-y-5">
        <Hero />
        <Deals />
        <CategoryGrid 
          title="Home and outdoor" 
          banner="/assets/home-banner.jpg" 
          items={HOME_OUTDOOR_ITEMS} 
        />
        <CategoryGrid 
          title="Consumer electronics and gadgets" 
          banner="/assets/elec-banner.jpg" 
          items={ELECTRONICS_ITEMS} 
        />
        <RFQForm />
        <Recommended />
        <Services />
      </main>
      <Footer />
    </div>
  );
}