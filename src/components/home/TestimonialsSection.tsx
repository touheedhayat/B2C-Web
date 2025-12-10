import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ray Coklan",
    rating: 4.5,
    text: "B2C Services is on top of their tasks always and hungry to work. A great resource and highly recommended team.",
  },
  {
    name: "Matt Morgan",
    rating: 4.9,
    text: "Designs and communication were great with the B2C team. They were able to accomplish every ask without too much guidance. Will definitely work with again!",
  },
  {
    name: "Ryan Flaherty",
    rating: 4.7,
    text: "B2C Services did a great job custom coding the website we needed, they followed our instructions and got the project completed successfully. Recommended by us for custom wordpress and coding projects. A+!",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Trusted by Thousands,{" "}
            <span className="gradient-text">Loved by Even More</span>
          </h2>
          <p className="section-subtitle">
            From startups chasing their first big win to enterprises scaling globally, thousands of clients have trusted us to build, market, and grow their digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-background p-8 rounded-xl border border-border card-hover"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-primary-foreground font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-foreground font-semibold">{testimonial.name}</h4>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(testimonial.rating)
                            ? "text-primary fill-primary"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                    <span className="text-muted-foreground text-sm ml-2">
                      {testimonial.rating} Rating
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
