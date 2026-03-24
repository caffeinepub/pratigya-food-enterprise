import { Button } from "@/components/ui/button";
import { Droplets, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Oils", href: "#products" },
  { label: "About Us", href: "#about" },
  { label: "Sourcing", href: "#promise" },
  { label: "Recipes", href: "#testimonials" },
  { label: "Contact", href: "#inquiry" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shadow-md"
              style={{
                background:
                  "linear-gradient(135deg, oklch(63.5 0.12 85), oklch(58 0.13 80))",
              }}
            >
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-serif font-bold text-brown-dark text-lg leading-tight">
                Pratigya
              </div>
              <div className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase font-sans">
                Food Enterprise
              </div>
            </div>
          </div>

          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-foreground hover:text-gold-dark transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button
              onClick={() => scrollTo("#inquiry")}
              data-ocid="header.request_quote.button"
              className="bg-gold-dark hover:bg-brown-dark text-white font-semibold px-5 py-2 rounded-full transition-colors"
            >
              Request a Quote
            </Button>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-beige transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.menu.toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-sm font-medium text-foreground py-2 hover:text-gold-dark transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => scrollTo("#inquiry")}
                className="bg-gold-dark hover:bg-brown-dark text-white font-semibold rounded-full mt-2"
              >
                Request a Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
