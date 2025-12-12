import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ExternalLink, Monitor, Smartphone, Box, Palette } from "lucide-react";

// Web Apps
import portfolioAthlinko from "@/assets/portfolio-athlinko.jpg";
import portfolioAirdna from "@/assets/portfolio-airdna.png";
import portfolioOptiml from "@/assets/portfolio-optiml.png";
import portfolioExploreLocations from "@/assets/portfolio-explore-locations.png";
import portfolioRealEstatePro from "@/assets/portfolio-realestate-pro.png";
import portfolioWeb1 from "@/assets/portfolio-web-1.jpg";

// Mobile Apps
import portfolioEcommerceApp from "@/assets/portfolio-ecommerce-app.jpg";
import portfolioEvCharging from "@/assets/portfolio-ev-charging.jpg";
import portfolioCarMarketplace from "@/assets/portfolio-car-marketplace.jpg";
import portfolioMobile1 from "@/assets/portfolio-mobile-1.jpg";
import portfolioMobile2 from "@/assets/portfolio-mobile-2.jpg";

// 3D Modeling
import portfolio3d1 from "@/assets/portfolio-3d-1.jpg";
import portfolio3d2 from "@/assets/portfolio-3d-2.jpg";

const categories = ["All", "Web Apps", "Mobile Apps", "UI/UX Design", "3D Modeling"];

const projects = [
  // Web Apps
  {
    id: 1,
    title: "Athlinko - Sports Analytics",
    category: "Web Apps",
    description: "Comprehensive sports analytics platform with priority management, detailed player insights, and real-time performance tracking for sports organizations.",
    image: portfolioAthlinko,
    technologies: ["React", "Node.js", "PostgreSQL", "Analytics"],
  },
  {
    id: 2,
    title: "AirDNA - Property Investment",
    category: "Web Apps",
    description: "Real estate investment analysis platform with financial projections, market analytics, and comprehensive property details for smart investment decisions.",
    image: portfolioAirdna,
    technologies: ["Next.js", "Python", "Machine Learning", "Data Analytics"],
  },
  {
    id: 3,
    title: "Optiml - Net Zero Real Estate",
    category: "Web Apps",
    description: "AI-powered real estate investment and renovation planning platform focused on sustainability, ESG management, and net-zero carbon goals.",
    image: portfolioOptiml,
    technologies: ["React", "AI/ML", "ESG Analytics", "SaaS"],
  },
  {
    id: 4,
    title: "ExploreLocations - Travel Discovery",
    category: "Web Apps",
    description: "Travel discovery platform helping users find airports, popular flying routes, and scenic driving routes with comprehensive location insights.",
    image: portfolioExploreLocations,
    technologies: ["React", "Maps API", "Travel Data", "SEO Optimized"],
  },
  {
    id: 5,
    title: "RealEstate Pro - Property Platform",
    category: "Web Apps",
    description: "Professional real estate platform with bid management, property listings, advanced search filters, and comprehensive market analytics dashboard.",
    image: portfolioRealEstatePro,
    technologies: ["Next.js", "PostgreSQL", "Real-time", "Dashboard"],
  },
  {
    id: 6,
    title: "E-Commerce Dashboard",
    category: "Web Apps",
    description: "Comprehensive e-commerce management dashboard with real-time analytics, inventory management, and sales tracking for online businesses.",
    image: portfolioWeb1,
    technologies: ["React", "Node.js", "MongoDB", "Charts"],
  },
  // Mobile Apps
  {
    id: 7,
    title: "ShopEase - E-Commerce App",
    category: "Mobile Apps",
    description: "Feature-rich e-commerce mobile app with flash sales, product discovery, secure checkout, coupon management, and intuitive shopping experience.",
    image: portfolioEcommerceApp,
    technologies: ["React Native", "Stripe", "Firebase", "Push Notifications"],
  },
  {
    id: 8,
    title: "EV Charge - Electric Vehicle Charging",
    category: "Mobile Apps",
    description: "Smart EV charging station finder app with real-time availability, booking system, charging progress tracking, and route planning integration.",
    image: portfolioEvCharging,
    technologies: ["Flutter", "Google Maps", "IoT Integration", "Real-time"],
  },
  {
    id: 9,
    title: "AutoDealer - Car Marketplace",
    category: "Mobile Apps",
    description: "Premium car marketplace app with e-wallet integration, order tracking, brand filtering, and 360° vehicle viewing for seamless car buying experience.",
    image: portfolioCarMarketplace,
    technologies: ["React Native", "Payment Gateway", "AR/360°", "Chat"],
  },
  {
    id: 10,
    title: "FitTrack Pro - Fitness App",
    category: "Mobile Apps",
    description: "Complete fitness tracking application with workout plans, progress monitoring, personalized recommendations, and social fitness challenges.",
    image: portfolioMobile1,
    technologies: ["React Native", "Firebase", "AI Coach", "HealthKit"],
  },
  {
    id: 11,
    title: "FoodieExpress - Delivery App",
    category: "Mobile Apps",
    description: "Food delivery app with restaurant listings, real-time order tracking, secure payment integration, and personalized recommendations.",
    image: portfolioMobile2,
    technologies: ["Flutter", "Stripe", "Google Maps", "Real-time"],
  },
  // UI/UX Design
  {
    id: 12,
    title: "E-Commerce App UI Kit",
    category: "UI/UX Design",
    description: "Complete UI/UX design system for e-commerce applications with dark theme, modern components, and seamless user flows.",
    image: portfolioEcommerceApp,
    technologies: ["Figma", "Design System", "Prototyping", "User Research"],
  },
  {
    id: 13,
    title: "EV Charging App Design",
    category: "UI/UX Design",
    description: "Modern and intuitive UI/UX design for electric vehicle charging application with map integration and real-time status updates.",
    image: portfolioEvCharging,
    technologies: ["Figma", "Adobe XD", "User Testing", "Wireframes"],
  },
  {
    id: 14,
    title: "Car Marketplace UI Design",
    category: "UI/UX Design",
    description: "Premium automotive marketplace interface design with clean layouts, intuitive navigation, and engaging visual hierarchy.",
    image: portfolioCarMarketplace,
    technologies: ["Figma", "Sketch", "Motion Design", "A/B Testing"],
  },
  {
    id: 15,
    title: "SaaS Dashboard Design",
    category: "UI/UX Design",
    description: "Comprehensive dashboard UI/UX design for SaaS platforms with data visualization, analytics widgets, and responsive layouts.",
    image: portfolioRealEstatePro,
    technologies: ["Figma", "Design Tokens", "Component Library", "Accessibility"],
  },
  // 3D Modeling
  {
    id: 16,
    title: "Premium Headphones 3D",
    category: "3D Modeling",
    description: "Photorealistic 3D product visualization for premium wireless headphones with detailed materials, textures, and studio lighting setup.",
    image: portfolio3d1,
    technologies: ["Blender", "Substance", "V-Ray", "Product Design"],
  },
  {
    id: 17,
    title: "Luxury Villa Visualization",
    category: "3D Modeling",
    description: "Architectural visualization for a luxury residential project with realistic evening lighting, landscaping, and interior design elements.",
    image: portfolio3d2,
    technologies: ["3ds Max", "Corona", "Photoshop", "Architecture"],
  },
  {
    id: 18,
    title: "Product Packaging 3D",
    category: "3D Modeling",
    description: "High-quality 3D product packaging visualization for consumer goods with realistic materials and professional lighting.",
    image: portfolio3d1,
    technologies: ["Blender", "KeyShot", "Packaging Design", "CGI"],
  },
  {
    id: 19,
    title: "Interior Design Render",
    category: "3D Modeling",
    description: "Photorealistic interior design visualization with furniture modeling, material texturing, and natural lighting simulation.",
    image: portfolio3d2,
    technologies: ["3ds Max", "V-Ray", "Interior Design", "Rendering"],
  },
  {
    id: 20,
    title: "Game Asset Characters",
    category: "3D Modeling",
    description: "High-poly character models for gaming with detailed textures, rigging, and animation-ready mesh topology.",
    image: portfolio3d1,
    technologies: ["ZBrush", "Maya", "Substance Painter", "Game Dev"],
  },
];

const categoryCounts = {
  "All": projects.length,
  "Web Apps": projects.filter(p => p.category === "Web Apps").length,
  "Mobile Apps": projects.filter(p => p.category === "Mobile Apps").length,
  "UI/UX Design": projects.filter(p => p.category === "UI/UX Design").length,
  "3D Modeling": projects.filter(p => p.category === "3D Modeling").length,
};

const categoryIcons = {
  "All": null,
  "Web Apps": Monitor,
  "Mobile Apps": Smartphone,
  "UI/UX Design": Palette,
  "3D Modeling": Box,
};

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-gradient opacity-50" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
              Explore our collection of successful projects across web development, mobile apps, UI/UX design, and 3D modeling. Each project represents our commitment to excellence.
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="font-display text-4xl font-bold gradient-text">{categoryCounts["Web Apps"]}</div>
                <p className="text-muted-foreground text-sm mt-1">Web Applications</p>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl font-bold gradient-text">{categoryCounts["Mobile Apps"]}</div>
                <p className="text-muted-foreground text-sm mt-1">Mobile Apps</p>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl font-bold gradient-text">{categoryCounts["UI/UX Design"]}</div>
                <p className="text-muted-foreground text-sm mt-1">UI/UX Designs</p>
              </div>
              <div className="text-center">
                <div className="font-display text-4xl font-bold gradient-text">{categoryCounts["3D Modeling"]}</div>
                <p className="text-muted-foreground text-sm mt-1">3D Projects</p>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-8 bg-card border-y border-border sticky top-20 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => {
                const Icon = categoryIcons[category as keyof typeof categoryIcons];
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      activeCategory === category
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            {/* Web Apps Section */}
            {(activeCategory === "All" || activeCategory === "Web Apps") && (
              <div className="mb-16">
                {activeCategory === "All" && (
                  <div className="flex items-center gap-3 mb-8">
                    <Monitor className="w-6 h-6 text-primary" />
                    <h2 className="font-display text-2xl font-bold text-foreground">Web Applications</h2>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {(activeCategory === "All" ? projects.filter(p => p.category === "Web Apps") : filteredProjects.filter(p => p.category === "Web Apps")).map((project) => (
                    <div
                      key={project.id}
                      className="bg-card rounded-2xl overflow-hidden border border-border card-hover group"
                    >
                      <div className="relative overflow-hidden aspect-video">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <Button variant="hero" size="sm">
                            View Project <ExternalLink className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-6">
                        <span className="text-primary text-sm font-medium">{project.category}</span>
                        <h3 className="text-foreground font-display font-semibold text-xl mt-2 mb-3">{project.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mobile Apps Section */}
            {(activeCategory === "All" || activeCategory === "Mobile Apps") && (
              <div className="mb-16">
                {activeCategory === "All" && (
                  <div className="flex items-center gap-3 mb-8">
                    <Smartphone className="w-6 h-6 text-primary" />
                    <h2 className="font-display text-2xl font-bold text-foreground">Mobile Applications</h2>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {(activeCategory === "All" ? projects.filter(p => p.category === "Mobile Apps") : filteredProjects.filter(p => p.category === "Mobile Apps")).map((project) => (
                    <div
                      key={project.id}
                      className="bg-card rounded-2xl overflow-hidden border border-border card-hover group"
                    >
                      <div className="relative overflow-hidden aspect-video">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <Button variant="hero" size="sm">
                            View Project <ExternalLink className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-6">
                        <span className="text-primary text-sm font-medium">{project.category}</span>
                        <h3 className="text-foreground font-display font-semibold text-xl mt-2 mb-3">{project.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* UI/UX Design Section */}
            {(activeCategory === "All" || activeCategory === "UI/UX Design") && (
              <div className="mb-16">
                {activeCategory === "All" && (
                  <div className="flex items-center gap-3 mb-8">
                    <Palette className="w-6 h-6 text-primary" />
                    <h2 className="font-display text-2xl font-bold text-foreground">UI/UX Design</h2>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {(activeCategory === "All" ? projects.filter(p => p.category === "UI/UX Design") : filteredProjects.filter(p => p.category === "UI/UX Design")).map((project) => (
                    <div
                      key={project.id}
                      className="bg-card rounded-2xl overflow-hidden border border-border card-hover group"
                    >
                      <div className="relative overflow-hidden aspect-video">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <Button variant="hero" size="sm">
                            View Project <ExternalLink className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-6">
                        <span className="text-primary text-sm font-medium">{project.category}</span>
                        <h3 className="text-foreground font-display font-semibold text-xl mt-2 mb-3">{project.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3D Modeling Section */}
            {(activeCategory === "All" || activeCategory === "3D Modeling") && (
              <div>
                {activeCategory === "All" && (
                  <div className="flex items-center gap-3 mb-8">
                    <Box className="w-6 h-6 text-primary" />
                    <h2 className="font-display text-2xl font-bold text-foreground">3D Modeling & Visualization</h2>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {(activeCategory === "All" ? projects.filter(p => p.category === "3D Modeling") : filteredProjects.filter(p => p.category === "3D Modeling")).map((project) => (
                    <div
                      key={project.id}
                      className="bg-card rounded-2xl overflow-hidden border border-border card-hover group"
                    >
                      <div className="relative overflow-hidden aspect-video">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <Button variant="hero" size="sm">
                            View Project <ExternalLink className="ml-2 w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-6">
                        <span className="text-primary text-sm font-medium">{project.category}</span>
                        <h3 className="text-foreground font-display font-semibold text-xl mt-2 mb-3">{project.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Want to See Your Project <span className="gradient-text">Here?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
              Let's work together to create something amazing. Share your idea and let's bring it to life.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Start Your Project
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;