import { Link } from "react-router-dom";
import { ArrowRight, Monitor, Smartphone, Box, Sparkles, ShoppingCart, Bot, Rocket, BarChart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  {
    icon: Rocket,
    title: "Custom Product Development",
    description: "Building scalable, high-performance applications tailored to your needs. Transform your ideas into reality with our expert development team.",
  },
  {
    icon: BarChart,
    title: "Expert Product Management",
    description: "We don't just build products; we handle, optimize, and scale them to ensure your ideas thrive in the real world.",
  },
  {
    icon: Users,
    title: "Flexible Developer Hiring",
    description: "Hire skilled developers on a monthly basis, perfectly matched to your requirements, with full transparency and management support.",
  },
  {
    icon: Bot,
    title: "AI & Automation Solutions",
    description: "Leverage the power of AI with image recognition, audio processing, machine learning, and intelligent automation for your business.",
  },
];

const stats = [
  { value: "8+", label: "Years of Experience" },
  { value: "100+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "24/7", label: "Support & Collaboration" },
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
            Transforming Ideas Into{" "}
            <span className="gradient-text">Digital Reality</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            B2C Services Limited is a product development company transforming ideas into reality for startups and enterprises worldwide. We build high-performance, scalable, and innovative applications—helping clients grow, raise funds, and strengthen their digital presence. With over 8 years of experience, we bring together modern JavaScript frameworks, cross-platform mobile development, AI, and backend expertise under one roof.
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
            Our Core <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subtitle">
            We combine technical excellence with clear communication, providing real-time updates and smooth collaboration. Whether it's Building A Product, Managing Product end-to-end, or Hiring Skilled Developers monthly, B2C Services ensures your success is our mission.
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
