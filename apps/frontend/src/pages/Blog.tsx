import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { submitNewsletterEmail } from "@/lib/forms";

const blogPosts = [
  {
    id: 1,
    title: "Magento Migration Simplified: How to Rebuild Your Store Without the Chaos",
    excerpt: "Magento migration is the process of moving your store to Magento 2 for better speed, security, and scalability without losing data, SEO, or performance.",
    category: "E-Commerce",
    author: "B2C Team",
    date: "Dec 5, 2024",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
  },
  {
    id: 2,
    title: "WooCommerce to Shopify? The Truths About What Happens After You Switch",
    excerpt: "Migrate from WooCommerce to Shopify and preserve SEO, boost speed, and simplify store management with our comprehensive guide.",
    category: "Migration",
    author: "B2C Team",
    date: "Dec 2, 2024",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
  },
  {
    id: 3,
    title: "The Shopify Migration Playbook: Move Your Store Without Losing Sales",
    excerpt: "How to migrate your online store to Shopify without losing sales, data, or SEO. A step-by-step guide for smooth, secure, and conversion-ready transitions.",
    category: "Shopify",
    author: "B2C Team",
    date: "Nov 28, 2024",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=500&fit=crop",
  },
  {
    id: 4,
    title: "AI in Software Development: How Machine Learning is Changing the Game",
    excerpt: "Discover how artificial intelligence and machine learning are revolutionizing the way we build and deploy software applications.",
    category: "AI & Technology",
    author: "B2C Team",
    date: "Nov 25, 2024",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",
  },
  {
    id: 5,
    title: "The Complete Guide to Mobile App Development in 2024",
    excerpt: "Everything you need to know about building successful mobile applications, from choosing the right framework to deployment strategies.",
    category: "Mobile Development",
    author: "B2C Team",
    date: "Nov 20, 2024",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop",
  },
  {
    id: 6,
    title: "UI/UX Design Trends That Will Dominate 2025",
    excerpt: "Stay ahead of the curve with these emerging design trends that are shaping the future of digital experiences.",
    category: "Design",
    author: "B2C Team",
    date: "Nov 15, 2024",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop",
  },
];

const Blog = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) {
      toast.error("Please enter your email.");
      return;
    }
    setNewsletterLoading(true);
    const result = await submitNewsletterEmail(email);
    setNewsletterLoading(false);
    if (result.ok) {
      toast.success(result.message ?? "Subscribed successfully!");
      setNewsletterEmail("");
    } else {
      toast.error(result.message ?? "Subscription failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-gradient opacity-50" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Insights That Power{" "}
              <span className="gradient-text">Digital Growth</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Stay ahead of the curve with our blogs on software development, digital marketing, UI/UX, and emerging tech. Fresh ideas, expert tips, and strategies to help your business grow smarter every day.
            </p>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-background rounded-2xl overflow-hidden border border-border card-hover group"
                >
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-muted-foreground text-sm mb-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </div>
                    </div>
                    <h3 className="text-foreground font-display font-semibold text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    <Link to="#" className="inline-flex items-center text-primary font-medium text-sm hover:underline">
                      Get more info <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="hero" size="lg">
                View all Blogs
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Subscribe to Our <span className="gradient-text">Newsletter</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
              Get the latest insights, tips, and industry news delivered straight to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                disabled={newsletterLoading}
              />
              <Button type="submit" variant="hero" size="lg" disabled={newsletterLoading}>
                {newsletterLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Subscribe"}
              </Button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
