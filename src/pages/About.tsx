import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Users, Award, Clock, Target, Lightbulb } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We're committed to delivering exceptional digital solutions that drive real business results for our clients.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "We stay ahead of the curve, constantly exploring new technologies and methodologies to deliver cutting-edge solutions.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "Our clients are at the heart of everything we do. We build lasting partnerships based on trust and transparency.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We hold ourselves to the highest standards, ensuring every project we deliver exceeds expectations.",
  },
];

const milestones = [
  { year: "2016", title: "Company Founded", description: "Started with a vision to transform ideas into digital reality" },
  { year: "2018", title: "First Major Projects", description: "Delivered high-performance applications for startups and enterprises" },
  { year: "2020", title: "AI & Automation", description: "Integrated AI solutions and automation into our service offerings" },
  { year: "2022", title: "Global Expansion", description: "Extended services to clients worldwide with flexible developer hiring" },
  { year: "2024", title: "100+ Projects", description: "Celebrating 8+ years of delivering value and technical excellence" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-gradient opacity-50" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Transforming Ideas Into{" "}
                  <span className="gradient-text">Digital Reality</span>
                </h1>
                <p className="text-muted-foreground text-lg mb-8">
                  B2C Services Limited is a product development company transforming ideas into reality for startups and enterprises worldwide. We build high-performance, scalable, and innovative applications—helping clients grow, raise funds, and strengthen their digital presence. We bring together the power of modern JavaScript frameworks, cross-platform mobile development, AI, and backend expertise under one roof. With over 8 years of experience, our team focuses on delivering value—not just technology.
                </p>
                <div className="space-y-4">
                  {["8+ Years of Experience", "100+ Projects Delivered", "Technical Excellence & Clear Communication"].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link to="/contact">
                    <Button variant="hero" size="lg">
                      Work With Us
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl blur-3xl" />
                <img
                  src={aboutTeam}
                  alt="B2C Services Team"
                  className="relative rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="section-title mb-4">
                Our Core <span className="gradient-text">Values</span>
              </h2>
              <p className="section-subtitle">
                These principles guide everything we do, from how we work with clients to how we build our team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-background p-6 rounded-xl border border-border card-hover group text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center mb-6 mx-auto group-hover:from-secondary/30 group-hover:to-primary/30 transition-all duration-300">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-foreground font-display font-semibold text-xl mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="section-title mb-4">
                Our <span className="gradient-text">Journey</span>
              </h2>
              <p className="section-subtitle">
                A decade of growth, innovation, and countless success stories.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-primary-foreground font-display font-bold">
                      {milestone.year}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-gradient-to-b from-primary to-transparent mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="text-foreground font-display font-semibold text-xl mb-2">{milestone.title}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Stats */}
        <section className="py-16 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <Clock className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-display text-3xl font-bold text-foreground mb-2">24/7</div>
                <p className="text-muted-foreground text-sm">Support Available</p>
              </div>
              <div>
                <Users className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-display text-3xl font-bold text-foreground mb-2">50+</div>
                <p className="text-muted-foreground text-sm">Team Members</p>
              </div>
              <div>
                <Award className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-display text-3xl font-bold text-foreground mb-2">25+</div>
                <p className="text-muted-foreground text-sm">Industry Awards</p>
              </div>
              <div>
                <Target className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-display text-3xl font-bold text-foreground mb-2">98%</div>
                <p className="text-muted-foreground text-sm">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
