import { Toaster } from "@/components/ui/sonner";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import InquirySection from "./components/InquirySection";
import ProductRange from "./components/ProductRange";
import PromiseBand from "./components/PromiseBand";
import Testimonials from "./components/Testimonials";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />
      <Header />
      <main>
        <HeroSection />
        <ProductRange />
        <PromiseBand />
        <AboutSection />
        <Testimonials />
        <InquirySection />
      </main>
      <Footer />
    </div>
  );
}
