import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";

const stars = [1, 2, 3, 4, 5];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-beige-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-gold-dark text-sm tracking-[0.25em] uppercase font-sans font-semibold mb-3">
            What Customers Say
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown-dark mb-12">
            Experience Authentic Taste
          </h2>

          <div className="bg-white rounded-2xl shadow-card p-8 sm:p-12 relative">
            <Quote className="w-16 h-16 text-gold/30 absolute top-6 left-6" />
            <div className="flex justify-center mb-5">
              {stars.map((s) => (
                <Star key={s} className="w-6 h-6 text-gold fill-gold" />
              ))}
            </div>
            <blockquote className="font-serif text-xl sm:text-2xl text-brown-dark leading-relaxed mb-6 italic">
              “Pratigya mustard oil is simply the best — pure, aromatic, and
              exactly how it should be. We’ve been using it in our restaurant
              for 3 years!”
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-white font-serif font-bold text-lg">
                R
              </div>
              <div className="text-left">
                <p className="font-semibold text-brown-dark font-sans">
                  Ramesh Sharma
                </p>
                <p className="text-sm text-muted-foreground font-sans">
                  Restaurant Owner, Delhi
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
