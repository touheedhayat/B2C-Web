import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { submitContactForm } from "@/lib/forms";
import { ADDRESSES, COMPANY_EMAIL, PHONES, SOCIAL_LINKS } from "@/constants/contact";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    country: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const result = await submitContactForm(formData);
      if (result.ok) {
        toast.success(result.message ?? "Thank you for your message! We'll get back to you soon.");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          company: "",
          country: "",
          message: "",
        });
      } else {
        toast.error(result.message ?? "Failed to send. Please try again.");
      }
    } catch (err) {
      console.error("Contact form error:", err);
      toast.error("Could not submit form. Check your connection and Firebase setup.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-gradient opacity-50" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have a project in mind? Let's discuss how we can help you achieve your goals.
            </p>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Form */}
              <div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-foreground text-sm font-medium mb-2">
                        First Name <span className="text-primary">*</span>
                      </label>
                      <Input
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="bg-background border-border"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-foreground text-sm font-medium mb-2">
                        Last Name <span className="text-primary">*</span>
                      </label>
                      <Input
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="bg-background border-border"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-foreground text-sm font-medium mb-2">
                        Email Address <span className="text-primary">*</span>
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-background border-border"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-foreground text-sm font-medium mb-2">
                        Phone No <span className="text-primary">*</span>
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="bg-background border-border"
                        placeholder="+92 300 1234567"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-foreground text-sm font-medium mb-2">
                        Company
                      </label>
                      <Input
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="bg-background border-border"
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <label className="block text-foreground text-sm font-medium mb-2">
                        Country
                      </label>
                      <Input
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="bg-background border-border"
                        placeholder="Pakistan"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-foreground text-sm font-medium mb-2">
                      Message <span className="text-primary">*</span>
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="bg-background border-border min-h-[150px]"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full md:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                    ) : (
                      <Send className="mr-2 w-5 h-5" />
                    )}{" "}
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    Speak <span className="gradient-text">to an Expert</span>
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    If you have any RFP requirements please share them with us at{" "}
                    <a href={`mailto:${COMPANY_EMAIL}`} className="text-primary hover:underline">
                      {COMPANY_EMAIL}
                    </a>{" "}
                    and if you are looking for a career-related enquiry please check our{" "}
                    <a href="#" className="text-primary hover:underline">
                      Career
                    </a>{" "}
                    section.
                  </p>
                  <p className="text-muted-foreground">
                    Discover the perfect solution for your business needs with us! Let's join forces and unlock the path to success.
                  </p>
                </div>

                {/* Social Links */}
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>

                {/* Contact Details */}
                <div className="space-y-6 pt-8 border-t border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-foreground font-semibold mb-1">Phone</h4>
                      {PHONES.map((phone) => (
                        <p key={phone.label} className="text-muted-foreground">
                          {phone.label}: {phone.value}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-foreground font-semibold mb-1">Email</h4>
                      <p className="text-muted-foreground">{COMPANY_EMAIL}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div className="space-y-4">
                      {ADDRESSES.map((address) => (
                        <div key={address.label}>
                          <h4 className="text-foreground font-semibold mb-1">{address.label}</h4>
                          <p className="text-muted-foreground">
                            {address.lines.map((line) => (
                              <span key={line}>
                                {line}
                                <br />
                              </span>
                            ))}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
