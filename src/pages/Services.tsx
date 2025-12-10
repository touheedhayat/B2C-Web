import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Monitor, 
  Smartphone, 
  Box, 
  ShoppingCart, 
  Bot, 
  Palette, 
  Search, 
  Cloud,
  ArrowRight,
  Check
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Web Application Development",
    description: "We build robust, scalable web applications using modern technologies. From complex SaaS platforms to enterprise solutions, we deliver products that drive business growth.",
    features: ["React & Next.js", "Node.js Backend", "Cloud Integration", "API Development"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that feel natural and perform flawlessly. We develop apps for iOS and Android that users love.",
    features: ["React Native", "Flutter", "iOS Native", "Android Native"],
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: Box,
    title: "3D Modeling & Animation",
    description: "Stunning 3D visualizations, product renders, and animations. We bring your ideas to life with photorealistic quality and attention to detail.",
    features: ["Product Visualization", "Architectural Renders", "3D Animation", "AR/VR Ready"],
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    description: "Complete e-commerce solutions that convert visitors into customers. From Shopify to custom platforms, we build stores that sell.",
    features: ["Shopify & WooCommerce", "Custom Platforms", "Payment Integration", "Inventory Management"],
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    icon: Bot,
    title: "AI & Chatbot Solutions",
    description: "Intelligent automation that enhances customer experience. We develop AI chatbots and agents that understand and respond naturally.",
    features: ["NLP Integration", "Custom AI Models", "24/7 Automation", "Multi-platform Support"],
    color: "from-violet-500/20 to-indigo-500/20",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design that delights and converts. We create intuitive interfaces that make complex tasks feel simple.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    icon: Search,
    title: "SEO & Digital Marketing",
    description: "Drive organic traffic and grow your online presence. Our data-driven strategies deliver measurable results.",
    features: ["Technical SEO", "Content Strategy", "PPC Campaigns", "Analytics"],
    color: "from-yellow-500/20 to-amber-500/20",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Scalable infrastructure and automated deployments. We optimize your operations for reliability and performance.",
    features: ["AWS & Azure", "CI/CD Pipelines", "Kubernetes", "24/7 Monitoring"],
    color: "from-teal-500/20 to-cyan-500/20",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-gradient opacity-50" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-10">
              End-to-end digital solutions that transform your business. From concept to deployment, we've got you covered with cutting-edge technology and creative expertise.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Discuss Your Project <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="bg-background p-8 rounded-2xl border border-border card-hover group"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-foreground font-display font-semibold text-2xl mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="section-title mb-4">
                Our <span className="gradient-text">Process</span>
              </h2>
              <p className="section-subtitle">
                A proven methodology that ensures project success every time.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Discovery", description: "We dive deep into understanding your business, goals, and challenges." },
                { step: "02", title: "Strategy", description: "We craft a detailed roadmap with clear milestones and deliverables." },
                { step: "03", title: "Development", description: "Our team brings your vision to life with agile development practices." },
                { step: "04", title: "Launch", description: "We ensure a smooth launch and provide ongoing support and optimization." },
              ].map((phase) => (
                <div key={phase.step} className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center mx-auto mb-6">
                    <span className="text-primary-foreground font-display font-bold text-2xl">{phase.step}</span>
                  </div>
                  <h3 className="text-foreground font-display font-semibold text-xl mb-3">{phase.title}</h3>
                  <p className="text-muted-foreground text-sm">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your <span className="gradient-text">Project?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve your digital goals. Get a free consultation with our experts.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Get Free Quote
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
