import { Droplets } from "lucide-react";

const quickLinks = ["Home", "Products", "About Us", "Contact"];
const products = [
  "Kachi Ghani 500ml",
  "Kachi Ghani 1L",
  "Kachi Ghani 2L",
  "Bulk Orders",
];
const year = new Date().getFullYear();

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const linkMap: Record<string, string> = {
    Home: "#home",
    Products: "#products",
    "About Us": "#about",
    Contact: "#inquiry",
  };

  return (
    <footer className="bg-brown-deeper text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold-dark flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <div
                  className="font-serif font-bold text-lg leading-tight"
                  style={{ color: "oklch(75 0.12 85)" }}
                >
                  Pratigya
                </div>
                <div className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-sans">
                  Food Enterprise
                </div>
              </div>
            </div>
            <p className="text-white/50 text-sm font-sans leading-relaxed">
              Bringing the authentic purity of traditional Kachi Ghani mustard
              oil from the farms of Rajasthan to kitchens across India.
            </p>
          </div>

          <div>
            <h4
              className="font-serif font-semibold text-base mb-4"
              style={{ color: "oklch(75 0.12 85)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    type="button"
                    onClick={() => scrollTo(linkMap[link] || "#home")}
                    data-ocid={`footer.${link.toLowerCase().replace(" ", "_")}.link`}
                    className="text-white/50 hover:text-white text-sm font-sans transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="font-serif font-semibold text-base mb-4"
              style={{ color: "oklch(75 0.12 85)" }}
            >
              Products
            </h4>
            <ul className="space-y-2">
              {products.map((p) => (
                <li key={p}>
                  <button
                    type="button"
                    onClick={() => scrollTo("#products")}
                    className="text-white/50 hover:text-white text-sm font-sans transition-colors"
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="font-serif font-semibold text-base mb-4"
              style={{ color: "oklch(75 0.12 85)" }}
            >
              Contact
            </h4>
            <ul className="space-y-2 text-white/50 text-sm font-sans">
              <li>Industrial Area, Rajasthan, India</li>
              <li>info@pratigya.com</li>
              <li>+91 98765 43210</li>
              <li>Mon–Sat, 9 AM – 6 PM IST</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm font-sans">
            © {year} Pratigya Food Enterprise. All rights reserved.
          </p>
          <p className="text-white/25 text-xs font-sans">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "oklch(75 0.12 85)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
