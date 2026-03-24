import { Droplets, Leaf, Star, Wheat } from "lucide-react";
import { motion } from "motion/react";

const promises = [
  {
    icon: Leaf,
    title: "100% Pure & Natural",
    desc: "No additives, no preservatives. Just pure mustard oil as nature intended.",
  },
  {
    icon: Droplets,
    title: "Traditionally Extracted",
    desc: "Kachi Ghani cold-press process preserves full nutritional value and aroma.",
  },
  {
    icon: Wheat,
    title: "Farm Sourced",
    desc: "Directly sourced from trusted mustard farms across Rajasthan and MP.",
  },
  {
    icon: Star,
    title: "Rich Aroma & Taste",
    desc: "Signature pungent aroma that elevates every dish to restaurant quality.",
  },
];

export default function PromiseBand() {
  return (
    <section id="promise" className="py-16 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown-dark mb-3">
            The Pratigya Promise
          </h2>
          <p className="text-muted-foreground font-sans">
            Every bottle carries our commitment to quality, purity, and
            tradition.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {promises.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-white shadow-card flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-gold-dark" />
              </div>
              <h3 className="font-serif font-semibold text-brown-dark text-lg mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
