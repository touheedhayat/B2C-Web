import { Link } from "react-router-dom";
import { ArrowRight, Monitor, Smartphone, Box, Sparkles, ShoppingCart, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "A mobile app should feel natural, useful, and memorable. We develop & design mobile applications for startups and businesses across iOS and Android.",
  },
  {
    icon: Monitor,
    title: "Customized Web App",
    description: "Our web app development offerings are designed to provide seamless, robust, and scalable solutions tailored to your unique business needs.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    description: "As a leading ecommerce development company, we design and develop custom ecommerce platforms that help brands sell smarter.",
  },
  {
    icon: Bot,
    title: "AI Chatbots & AI Agents",
    description: "We're a leading provider of AI agents and AI chatbots, helping businesses deliver instant, accurate, and personalized interactions.",
  },
];

const stats = [
  { value: "10+", label: "Years in digital marketing & development" },
  { value: "10K+", label: "Successful projects delivered" },
  { value: "2500+", label: "Satisfied clients worldwide" },
  { value: "100M+", label: "Revenue generated for clients" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Digital technology background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold mb-6 animate-fade-in">
            Full-Service Agency for{" "}
            <span className="gradient-text">Software, Apps, and Web Development</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            With a decade of experience in digital product development, we've transformed ideas into interactive apps, custom web platforms, e-commerce stores, and SaaS solutions. At B2C Services, we focus on building custom software that launches 50% faster, grows with your business, and strengthens your online presence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Start Your Project <ArrowRight className="ml-2" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="heroOutline" size="xl">
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesPreview = () => {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Award-Winning Digital Products &{" "}
            <span className="gradient-text">Software Solutions</span>
          </h2>
          <p className="section-subtitle">
            Software doesn't have to be boring. From SaaS to apps to websites to enterprise tools, we turn complex ideas into digital products people actually love to use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="bg-background p-6 rounded-xl border border-border card-hover group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center mb-4 group-hover:from-secondary/30 group-hover:to-primary/30 transition-all duration-300">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-foreground font-display font-semibold text-lg mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="hero" size="lg">
              View all services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  return (
    <section className="py-16 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { HeroSection, ServicesPreview, StatsSection };
