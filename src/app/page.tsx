import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import FeaturedRestaurants from "@/components/FeaturedRestaurants";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <CategorySection />
      <FeaturedRestaurants />
    </main>
  );
}

