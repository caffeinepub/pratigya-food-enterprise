import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitInquiry } from "../hooks/useQueries";

const initialForm = {
  name: "",
  email: "",
  phoneNumber: "",
  companyName: "",
  product: "",
  orderDetails: "",
  message: "",
};

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Pratigya Food Enterprise, Industrial Area, Rajasthan, India",
  },
  { icon: Mail, label: "Email", value: "info@pratigya.com" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: Clock, label: "Business Hours", value: "Mon–Sat, 9 AM – 6 PM IST" },
];

export default function InquirySection() {
  const [form, setForm] = useState(initialForm);
  const { mutateAsync, isPending } = useSubmitInquiry();

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutateAsync({
        name: form.name,
        email: form.email,
        phoneNumber: form.phoneNumber,
        companyName: form.companyName,
        orderDetails: `Product: ${form.product} | Qty: ${form.orderDetails}`,
        message: form.message,
      });
      toast.success(
        "Inquiry submitted! We'll get back to you within 24 hours.",
        { duration: 5000 },
      );
      setForm(initialForm);
    } catch {
      toast.error("Failed to submit. Please try again or call us directly.");
    }
  };

  return (
    <section id="inquiry" className="py-20 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold-dark text-sm tracking-[0.25em] uppercase font-sans font-semibold mb-3">
            Get in Touch
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown-dark mb-3">
            Place an Inquiry / Bulk Order
          </h2>
          <p className="text-muted-foreground font-sans">
            Fill in your details and our team will respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
            data-ocid="inquiry.panel"
          >
            <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="inq-name"
                      className="font-sans text-sm font-medium text-brown-dark"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="inq-name"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      data-ocid="inquiry.name.input"
                      className="font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="inq-email"
                      className="font-sans text-sm font-medium text-brown-dark"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="inq-email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      data-ocid="inquiry.email.input"
                      className="font-sans"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="inq-phone"
                      className="font-sans text-sm font-medium text-brown-dark"
                    >
                      Phone Number *
                    </Label>
                    <Input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phoneNumber}
                      onChange={(e) =>
                        handleChange("phoneNumber", e.target.value)
                      }
                      data-ocid="inquiry.phone.input"
                      className="font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="inq-company"
                      className="font-sans text-sm font-medium text-brown-dark"
                    >
                      Company / Business Name
                    </Label>
                    <Input
                      id="inq-company"
                      placeholder="Your company name"
                      value={form.companyName}
                      onChange={(e) =>
                        handleChange("companyName", e.target.value)
                      }
                      data-ocid="inquiry.company.input"
                      className="font-sans"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label className="font-sans text-sm font-medium text-brown-dark">
                      Product of Interest *
                    </Label>
                    <Select
                      value={form.product}
                      onValueChange={(v) => handleChange("product", v)}
                    >
                      <SelectTrigger
                        data-ocid="inquiry.product.select"
                        className="font-sans"
                      >
                        <SelectValue placeholder="Select product" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kachi-ghani-500ml">
                          Kachi Ghani 500ml
                        </SelectItem>
                        <SelectItem value="kachi-ghani-1l">
                          Kachi Ghani 1L
                        </SelectItem>
                        <SelectItem value="kachi-ghani-2l">
                          Kachi Ghani 2L
                        </SelectItem>
                        <SelectItem value="bulk-15l">Bulk 15L</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="inq-qty"
                      className="font-sans text-sm font-medium text-brown-dark"
                    >
                      Order Quantity
                    </Label>
                    <Input
                      id="inq-qty"
                      placeholder="e.g. 50 units / 500 kg"
                      value={form.orderDetails}
                      onChange={(e) =>
                        handleChange("orderDetails", e.target.value)
                      }
                      data-ocid="inquiry.quantity.input"
                      className="font-sans"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="inq-msg"
                    className="font-sans text-sm font-medium text-brown-dark"
                  >
                    Message / Additional Details
                  </Label>
                  <Textarea
                    id="inq-msg"
                    rows={4}
                    placeholder="Tell us about your requirements, delivery location, or any questions..."
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    data-ocid="inquiry.message.textarea"
                    className="font-sans resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isPending}
                  data-ocid="inquiry.submit.button"
                  className="w-full bg-gold-dark hover:bg-brown-dark text-white font-semibold py-3 text-base rounded-full tracking-wider transition-all hover:shadow-lg"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      SUBMIT INQUIRY
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-brown-dark rounded-2xl p-6 sm:p-8 text-white h-full">
              <h3
                className="font-serif text-2xl font-bold mb-6"
                style={{ color: "oklch(75 0.12 85)" }}
              >
                Contact Us
              </h3>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <item.icon
                        className="w-5 h-5"
                        style={{ color: "oklch(75 0.12 85)" }}
                      />
                    </div>
                    <div>
                      <p
                        className="text-xs uppercase tracking-wider font-sans mb-1"
                        style={{ color: "oklch(75 0.12 85)" }}
                      >
                        {item.label}
                      </p>
                      <p className="text-white/90 font-sans text-sm leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-white/50 text-xs font-sans leading-relaxed">
                  For urgent bulk inquiries, call us directly during business
                  hours. We respond to all inquiries within 24 hours.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
