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
import portfolioMobileBanking from "@/assets/portfolio-mobile-banking.jpg";
import portfolioMobileHealth from "@/assets/portfolio-mobile-health.jpg";
import portfolioMobileMusic from "@/assets/portfolio-mobile-music.jpg";
import portfolioMobileSocial from "@/assets/portfolio-mobile-social.jpg";
import portfolioMobileTravel from "@/assets/portfolio-mobile-travel.jpg";
import portfolioEvCharging from "@/assets/portfolio-ev-charging.jpg";
import portfolioEcommerceApp from "@/assets/portfolio-ecommerce-app.jpg";
import portfolioCarMarketplace from "@/assets/portfolio-car-marketplace.jpg";

// 3D Modeling
import portfolio3dPerfume from "@/assets/portfolio-3d-perfume.jpg";
import portfolio3dInterior from "@/assets/portfolio-3d-interior.jpg";
import portfolio3dCar from "@/assets/portfolio-3d-car.jpg";
import portfolio3dCharacter from "@/assets/portfolio-3d-character.jpg";
import portfolio3dSneaker from "@/assets/portfolio-3d-sneaker.jpg";
import portfolio3dCharacterElderly from "@/assets/portfolio-3d-1.jpg";

// UI/UX Design
import portfolioUiuxCrypto from "@/assets/portfolio-uiux-crypto.jpg";
import portfolioUiuxLearning from "@/assets/portfolio-uiux-learning.jpg";
import portfolioUiuxRestaurant from "@/assets/portfolio-uiux-restaurant.jpg";
import portfolioUiuxSmarthome from "@/assets/portfolio-uiux-smarthome.jpg";
import portfolioUiuxFitness from "@/assets/portfolio-uiux-fitness.jpg";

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
    title: "FinBank - Mobile Banking",
    category: "Mobile Apps",
    description: "Feature-rich mobile banking app with account dashboard, transaction history, card management, and secure payment features.",
    image: portfolioMobileBanking,
    technologies: ["React Native", "Stripe", "Firebase", "Biometrics"],
  },
  {
    id: 8,
    title: "MediCare - Telemedicine App",
    category: "Mobile Apps",
    description: "Healthcare telemedicine app with video consultations, appointment booking, patient records, and prescription management.",
    image: portfolioMobileHealth,
    technologies: ["Flutter", "WebRTC", "HIPAA Compliant", "Cloud"],
  },
  {
    id: 9,
    title: "SoundWave - Music Streaming",
    category: "Mobile Apps",
    description: "Music streaming app with audio player, playlist management, equalizer visualization, and social sharing features.",
    image: portfolioMobileMusic,
    technologies: ["React Native", "Audio API", "Firebase", "Social"],
  },
  {
    id: 10,
    title: "ConnectHub - Social Media",
    category: "Mobile Apps",
    description: "Social media platform with stories, feed, messaging, profile management, and content discovery features.",
    image: portfolioMobileSocial,
    technologies: ["Flutter", "Firebase", "Push Notifications", "Chat"],
  },
  {
    id: 11,
    title: "TravelMate - Travel Booking",
    category: "Mobile Apps",
    description: "Complete travel booking app with destination search, flight booking, hotel reservations, and itinerary planning.",
    image: portfolioMobileTravel,
    technologies: ["React Native", "APIs", "Stripe", "Maps"],
  },
  {
    id: 22,
    title: "ChargePoint - EV Charging Network",
    category: "Mobile Apps",
    description: "Comprehensive electric vehicle charging app with station locator, real-time availability, booking system, charging progress tracking, and payment integration.",
    image: portfolioEvCharging,
    technologies: ["Flutter", "Maps API", "Payment Gateway", "IoT Integration"],
  },
  {
    id: 23,
    title: "ShopEasy - E-Commerce Mobile App",
    category: "Mobile Apps",
    description: "Modern e-commerce mobile app with flash sales, product discovery, shopping cart, secure checkout, order tracking, and personalized recommendations.",
    image: portfolioEcommerceApp,
    technologies: ["React Native", "Stripe", "Firebase", "Push Notifications"],
  },
  {
    id: 24,
    title: "AutoMarket - Car Marketplace",
    category: "Mobile Apps",
    description: "Premium car marketplace app with advanced search, 360° views, booking system, e-wallet integration, chat with dealers, and transaction history.",
    image: portfolioCarMarketplace,
    technologies: ["Flutter", "3D Viewer", "Payment Integration", "Real-time Chat"],
  },
  // UI/UX Design
  {
    id: 12,
    title: "CryptoTrade - Trading Dashboard",
    category: "UI/UX Design",
    description: "Cryptocurrency trading platform UI with real-time charts, portfolio tracking, and advanced trading interface design.",
    image: portfolioUiuxCrypto,
    technologies: ["Figma", "Design System", "Prototyping", "Dark Theme"],
  },
  {
    id: 13,
    title: "EduLearn - Learning Platform",
    category: "UI/UX Design",
    description: "Educational platform interface with course management, progress tracking, video lessons, and gamification elements.",
    image: portfolioUiuxLearning,
    technologies: ["Figma", "Adobe XD", "User Testing", "Wireframes"],
  },
  {
    id: 14,
    title: "FoodOrder - Restaurant App",
    category: "UI/UX Design",
    description: "Restaurant ordering interface with menu design, cart functionality, customization options, and checkout flow.",
    image: portfolioUiuxRestaurant,
    technologies: ["Figma", "Sketch", "Motion Design", "A/B Testing"],
  },
  {
    id: 15,
    title: "SmartHome - IoT Control App",
    category: "UI/UX Design",
    description: "Smart home control interface with device management, room scenes, temperature controls, and lighting settings.",
    image: portfolioUiuxSmarthome,
    technologies: ["Figma", "Design Tokens", "Component Library", "Dark Mode"],
  },
  {
    id: 16,
    title: "FitLife - Fitness Tracker",
    category: "UI/UX Design",
    description: "Fitness app interface with workout tracking, body metrics, progress charts, and motivational design elements.",
    image: portfolioUiuxFitness,
    technologies: ["Figma", "Prototyping", "User Research", "Accessibility"],
  },
  // 3D Modeling
  {
    id: 17,
    title: "Luxury Perfume Visualization",
    category: "3D Modeling",
    description: "Photorealistic 3D product visualization for luxury perfume bottle with golden accents and dramatic studio lighting.",
    image: portfolio3dPerfume,
    technologies: ["Blender", "Substance", "V-Ray", "Product Design"],
  },
  {
    id: 18,
    title: "Modern Interior Render",
    category: "3D Modeling",
    description: "Architectural visualization for luxury apartment with panoramic city views, minimalist furniture, and warm evening lighting.",
    image: portfolio3dInterior,
    technologies: ["3ds Max", "Corona", "Photoshop", "Architecture"],
  },
  {
    id: 19,
    title: "Sports Car Visualization",
    category: "3D Modeling",
    description: "High-end automotive CGI visualization featuring a sleek concept sports car with metallic blue finish and studio reflections.",
    image: portfolio3dCar,
    technologies: ["Blender", "KeyShot", "Automotive CGI", "Rendering"],
  },
  {
    id: 20,
    title: "Sci-Fi Robot Character",
    category: "3D Modeling",
    description: "Detailed 3D character design of a futuristic robot warrior with armor plating, energy core, and dynamic pose.",
    image: portfolio3dCharacter,
    technologies: ["ZBrush", "Maya", "Substance Painter", "Game Dev"],
  },
  {
    id: 21,
    title: "Athletic Sneaker 3D",
    category: "3D Modeling",
    description: "Product visualization of modern athletic sneaker with detailed mesh texture, floating angle, and professional lighting.",
    image: portfolio3dSneaker,
    technologies: ["Blender", "KeyShot", "Product Design", "E-commerce"],
  },
  {
    id: 25,
    title: "Stylized Character Design - Elderly Gentleman",
    category: "3D Modeling",
    description: "Detailed 3D character modeling of a stylized elderly gentleman with exaggerated features. Includes multiple poses, wireframe studies, and concept art integration. Features hand-drawn aesthetic with professional 3D rendering techniques showcasing character from different angles.",
    image: portfolio3dCharacterElderly,
    technologies: ["Blender", "ZBrush", "Maya", "Character Design", "3D Sculpting", "Concept Art"],
  },
];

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
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Explore our collection of successful projects across web development, mobile apps, UI/UX design, and 3D modeling. Each project represents our commitment to excellence.
            </p>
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
              <div className="mb-16">
                {activeCategory === "All" && (
                  <div className="flex items-center gap-3 mb-8">
                    <Box className="w-6 h-6 text-primary" />
                    <h2 className="font-display text-2xl font-bold text-foreground">3D Modeling</h2>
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
        <section className="py-24 bg-card border-t border-border">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Let's discuss how we can bring your vision to life with our expertise in web, mobile, UI/UX, and 3D development.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Get in Touch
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
