import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex items-center overflow-hidden"
      style={{
        backgroundImage:
          "url(/assets/generated/hero-mustard-field.dim_1600x700.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(42,29,16,0.88) 0%, rgba(42,29,16,0.65) 40%, rgba(42,29,16,0.15) 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white order-2 lg:order-1"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-sm tracking-[0.3em] uppercase font-sans font-medium mb-4"
              style={{ color: "oklch(75 0.12 85)" }}
            >
              Pure ✦ Natural ✦ Traditional
            </motion.p>
            <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-white leading-tight mb-6">
              Pratigya
              <br />
              <span style={{ color: "oklch(75 0.12 85)" }}>Food</span>
              <br />
              Enterprise
            </h1>
            <p className="text-white/80 text-lg font-sans leading-relaxed mb-8 max-w-md">
              Experience the authentic richness of Kachi Ghani Mustard Oil —
              cold-pressed from farm-fresh mustard seeds, bringing traditional
              purity to every kitchen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollTo("#products")}
                data-ocid="hero.explore_oils.button"
                className="bg-gold-dark hover:bg-brown-dark text-white font-semibold px-8 py-3 rounded-full text-base transition-all hover:shadow-lg"
              >
                Explore Our Oils
              </Button>
              <Button
                onClick={() => scrollTo("#inquiry")}
                data-ocid="hero.request_quote.button"
                variant="outline"
                className="border-2 text-white font-semibold px-8 py-3 rounded-full text-base transition-all bg-transparent hover:bg-white/10"
                style={{ borderColor: "oklch(75 0.12 85)" }}
              >
                Request Quote
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <img
              src="/assets/generated/mustard-oil-bottle.dim_600x700.png"
              alt="Pratigya Kachi Ghani Mustard Oil Bottle"
              className="h-[320px] sm:h-[420px] lg:h-[520px] w-auto object-contain drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
      >
        <ChevronDown className="w-6 h-6 text-white/60" />
      </motion.div>
    </section>
  );
}
