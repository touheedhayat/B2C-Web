import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ExternalLink, Monitor, Smartphone, Box } from "lucide-react";
import portfolioWeb1 from "@/assets/portfolio-web-1.jpg";
import portfolioWeb2 from "@/assets/portfolio-web-2.jpg";
import portfolioWeb3 from "@/assets/portfolio-web-3.jpg";
import portfolioWeb4 from "@/assets/portfolio-web-4.jpg";
import portfolioWeb5 from "@/assets/portfolio-web-5.jpg";
import portfolioWeb6 from "@/assets/portfolio-web-6.jpg";
import portfolioMobile1 from "@/assets/portfolio-mobile-1.jpg";
import portfolioMobile2 from "@/assets/portfolio-mobile-2.jpg";
import portfolio3d1 from "@/assets/portfolio-3d-1.jpg";
import portfolio3d2 from "@/assets/portfolio-3d-2.jpg";

const categories = ["All", "Web Apps", "Mobile Apps", "3D Modeling"];

const projects = [
  // Web Apps
  {
    id: 1,
    title: "E-Commerce Dashboard",
    category: "Web Apps",
    description: "A comprehensive e-commerce management dashboard with real-time analytics, inventory management, and sales tracking.",
    image: portfolioWeb1,
    technologies: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "SaaS Analytics Platform",
    category: "Web Apps",
    description: "Business intelligence dashboard with advanced analytics, reporting, and data visualization features.",
    image: portfolioWeb2,
    technologies: ["Next.js", "PostgreSQL", "AWS"],
  },
  {
    id: 3,
    title: "Healthcare Management System",
    category: "Web Apps",
    description: "Complete healthcare platform for patient management, appointments, medical records, and analytics.",
    image: portfolioWeb3,
    technologies: ["React", "Node.js", "HIPAA Compliant"],
  },
  {
    id: 4,
    title: "Real Estate Portal",
    category: "Web Apps",
    description: "Property listing and management platform with advanced search, map integration, and virtual tours.",
    image: portfolioWeb4,
    technologies: ["Next.js", "Google Maps", "Prisma"],
  },
  {
    id: 5,
    title: "Learning Management System",
    category: "Web Apps",
    description: "Complete LMS for online education with course management, video streaming, and progress tracking.",
    image: portfolioWeb5,
    technologies: ["React", "AWS", "Video Streaming"],
  },
  {
    id: 6,
    title: "Restaurant POS System",
    category: "Web Apps",
    description: "Point of sale and restaurant management system with menu management, orders, and analytics.",
    image: portfolioWeb6,
    technologies: ["React", "Stripe", "Real-time"],
  },
  // Mobile Apps
  {
    id: 7,
    title: "FitTrack Pro",
    category: "Mobile Apps",
    description: "A fitness tracking mobile app with workout plans, progress monitoring, and personalized recommendations.",
    image: portfolioMobile1,
    technologies: ["React Native", "Firebase", "AI"],
  },
  {
    id: 8,
    title: "FoodieExpress",
    category: "Mobile Apps",
    description: "Food delivery app with restaurant listings, order tracking, and secure payment integration.",
    image: portfolioMobile2,
    technologies: ["Flutter", "Stripe", "Google Maps"],
  },
  // 3D Modeling
  {
    id: 9,
    title: "Premium Headphones",
    category: "3D Modeling",
    description: "Photorealistic 3D product visualization for premium wireless headphones with detailed materials and lighting.",
    image: portfolio3d1,
    technologies: ["Blender", "Substance", "V-Ray"],
  },
  {
    id: 10,
    title: "Luxury Villa Visualization",
    category: "3D Modeling",
    description: "Architectural visualization for a luxury residential project with realistic evening lighting and landscaping.",
    image: portfolio3d2,
    technologies: ["3ds Max", "Corona", "Photoshop"],
  },
];

const categoryCounts = {
  "All": projects.length,
  "Web Apps": projects.filter(p => p.category === "Web Apps").length,
  "Mobile Apps": projects.filter(p => p.category === "Mobile Apps").length,
  "3D Modeling": projects.filter(p => p.category === "3D Modeling").length,
};

const categoryIcons = {
  "All": null,
  "Web Apps": Monitor,
  "Mobile Apps": Smartphone,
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
              Explore our collection of successful projects across web development, mobile apps, and 3D modeling. Each project represents our commitment to excellence.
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
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      activeCategory === category ? "bg-primary-foreground/20" : "bg-background"
                    }`}>
                      {categoryCounts[category as keyof typeof categoryCounts]}
                    </span>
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
                    <span className="text-muted-foreground">({categoryCounts["Web Apps"]} Projects)</span>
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
                    <span className="text-muted-foreground">({categoryCounts["Mobile Apps"]} Projects)</span>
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

            {/* 3D Modeling Section */}
            {(activeCategory === "All" || activeCategory === "3D Modeling") && (
              <div>
                {activeCategory === "All" && (
                  <div className="flex items-center gap-3 mb-8">
                    <Box className="w-6 h-6 text-primary" />
                    <h2 className="font-display text-2xl font-bold text-foreground">3D Modeling & Visualization</h2>
                    <span className="text-muted-foreground">({categoryCounts["3D Modeling"]} Projects)</span>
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
