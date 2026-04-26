import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HowItWorks from "@/components/home/HowItWorks";
import BlogPreview from "@/components/home/BlogPreview";
 
export default function HomePage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedProducts />
      <HowItWorks />
      <BlogPreview />
      <Footer />
    </main>
  );
}
 