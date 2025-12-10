import { Link } from "react-router-dom";
import { GraduationCap, Building2, Stethoscope, Home, Car, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

const industries = [
  {
    icon: GraduationCap,
    title: "Education Solution",
    description: "In an era where learning knows no bounds, we're committed to breaking down barriers with tailored digital solutions. Our aim is to make education more accessible, engaging, and impactful.",
  },
  {
    icon: Building2,
    title: "Farmhouse Marketing",
    description: "Turn your Karachi farmhouse into a fully-booked brand with expert website development, booking systems, SEO, social media campaigns, and viral video content all from one local team.",
  },
  {
    icon: Stethoscope,
    title: "Medical Solution",
    description: "We specialize in healthcare solutions that improve patient care and streamline operations. Our platforms integrate seamlessly with existing systems, enhancing everything from appointment scheduling to patient records.",
  },
  {
    icon: Home,
    title: "Rental",
    description: "Our rental solutions simplify the management of rental properties and services. We create intuitive platforms that make it easy for users to browse, book, and manage rentals.",
  },
  {
    icon: Car,
    title: "Automotive",
    description: "Stepping into the future, we revolutionize the automotive industry with advanced solutions that drive efficiency and innovation. Our expertise ensures your vehicles are equipped with the latest technologies.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce",
    description: "Exploring the top online shopping sites reveals a few key ingredients they all share, catapulting them ahead in the digital marketplace. These sites are a hit with smartphone users thanks to their responsive design.",
  },
];

const IndustriesSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Industries we've{" "}
            <span className="gradient-text">excelled in</span>
          </h2>
          <p className="section-subtitle">
            Our services are tailor-made and we are always striving to surpass your wildest expectations!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <div
              key={industry.title}
              className="bg-card p-6 rounded-xl border border-border card-hover group"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center mb-4 group-hover:from-secondary/30 group-hover:to-primary/30 transition-all duration-300">
                <industry.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-primary font-display font-semibold text-lg mb-3">{industry.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{industry.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="hero" size="lg">
              View all industries
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
