import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const points = [
  "Cold-pressed Kachi Ghani process since 1985",
  "Sourced from premium mustard farms in Rajasthan",
  "Zero chemicals, zero adulteration — lab tested",
  "Supplying homes, hotels and restaurants across India",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/assets/generated/about-oil-extraction.dim_600x450.jpg"
              alt="Traditional mustard oil extraction at Pratigya"
              className="rounded-2xl shadow-card-hover w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gold-dark text-sm tracking-[0.25em] uppercase font-sans font-semibold mb-3">
              Our Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown-dark mb-3">
              About Pratigya
              <br />
              Food Enterprise
            </h2>
            <p className="font-serif text-xl text-gold-dark italic mb-5">
              A Legacy of Purity and Quality.
            </p>
            <p className="text-foreground font-sans leading-relaxed mb-4">
              Pratigya Food Enterprise has been dedicated to producing the
              finest mustard oil using time-honoured traditional methods for
              decades. Based in Rajasthan, the heartland of mustard cultivation
              in India, we trace every bottle back to its farm-fresh origins.
            </p>
            <p className="text-foreground font-sans leading-relaxed mb-8">
              Our Kachi Ghani cold-press extraction preserves the full
              nutritional profile, signature aroma, and authentic taste that
              modern consumers and professional chefs demand. From farm to
              bottle, every step reflects our unwavering commitment to purity.
            </p>
            <ul className="space-y-3">
              {points.map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground font-sans">
                    {pt}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
