import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Droplets } from "lucide-react";
import { motion } from "motion/react";

const products = [
  {
    name: "Kachi Ghani Mustard Oil",
    size: "500ml",
    tag: "Cold Pressed · Premium",
    desc: "Perfect for daily cooking. Cold-pressed formula preserves natural nutrients and the signature pungent aroma.",
    highlight: false,
    id: "500ml",
  },
  {
    name: "Kachi Ghani Mustard Oil",
    size: "1L",
    tag: "Most Popular",
    desc: "Our bestseller — ideal for families seeking authentic flavour in curries, tadkas and marinades.",
    highlight: true,
    id: "1l",
  },
  {
    name: "Kachi Ghani Mustard Oil",
    size: "2L",
    tag: "Family Pack",
    desc: "Great value family size. Traditional cold-pressed process retaining full aroma and nutritional benefits.",
    highlight: false,
    id: "2l",
  },
  {
    name: "Bulk Mustard Oil",
    size: "15L",
    tag: "Wholesale · Restaurant",
    desc: "Designed for restaurants, caterers and bulk buyers. Commercial-grade purity with bulk pricing available.",
    highlight: false,
    id: "15l",
  },
];

export default function ProductRange() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold-dark text-sm tracking-[0.25em] uppercase font-sans font-semibold mb-3">
            Our Collection
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown-dark mb-4">
            Our Product Range
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-sans">
            From household essentials to commercial bulk orders — pure Kachi
            Ghani mustard oil in every size.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl overflow-hidden mb-12 shadow-card"
        >
          <img
            src="/assets/generated/product-range.dim_800x600.jpg"
            alt="Pratigya Mustard Oil Product Range"
            className="w-full h-56 sm:h-72 object-cover"
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`products.item.${i + 1}`}
            >
              <Card
                className={`h-full flex flex-col shadow-card hover:shadow-card-hover transition-shadow ${product.highlight ? "border-gold ring-2 ring-gold/30" : "border-border"}`}
              >
                <CardContent className="p-6 flex-1">
                  <div className="w-12 h-12 rounded-full bg-beige flex items-center justify-center mb-4">
                    <Droplets className="w-6 h-6 text-gold-dark" />
                  </div>
                  {product.highlight && (
                    <span className="inline-block bg-gold-dark text-white text-[11px] font-semibold tracking-wider uppercase rounded-full px-3 py-0.5 mb-3">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-serif font-semibold text-brown-dark text-lg leading-tight mb-1">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-gold-dark font-sans mb-1">
                    {product.size}
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                    {product.tag}
                  </p>
                  <p className="text-sm text-foreground font-sans leading-relaxed">
                    {product.desc}
                  </p>
                </CardContent>
                <CardFooter className="px-6 pb-6">
                  <Button
                    onClick={() => scrollTo("#inquiry")}
                    data-ocid={`products.inquire.button.${i + 1}`}
                    className="w-full bg-gold-dark hover:bg-brown-dark text-white font-semibold rounded-full transition-colors"
                  >
                    Inquire Now
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
