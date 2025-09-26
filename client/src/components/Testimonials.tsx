import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Card from "./Card";
import customer1 from "@assets/stock_images/happy_customers_with_9d0cc124.jpg";
import customer2 from "@assets/stock_images/happy_customers_with_617e92e1.jpg";
import customer3 from "@assets/stock_images/happy_customers_with_936071af.jpg";

// todo: remove mock functionality
const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    image: customer1,
    content: "SolarPro transformed our home with an amazing solar installation. Our electricity bills have decreased by 80% and the team was incredibly professional throughout the entire process.",
    rating: 5
  },
  {
    name: "Mark Rodriguez",
    role: "Business Owner",
    content: "The commercial solar installation for our warehouse exceeded all expectations. The return on investment has been fantastic and their ongoing support is excellent.",
    image: customer2,
    rating: 5
  },
  {
    name: "Emily Chen",
    role: "Homeowner",
    content: "From consultation to installation, everything was seamless. The team explained every step and our system has been producing clean energy reliably for over two years now.",
    image: customer3,
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            data-testid="text-testimonials-title"
          >
            What Our Customers Say
          </h2>
          <p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            data-testid="text-testimonials-subtitle"
          >
            Don't just take our word for it. Here's what our satisfied customers 
            have to say about their solar energy experience with us.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              data-testid={`card-testimonial-${index}`}
            >
              <Card className="h-full">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                
                <p
                  className="text-muted-foreground mb-6 leading-relaxed italic"
                  data-testid={`text-testimonial-content-${index}`}
                >
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                    data-testid={`img-testimonial-avatar-${index}`}
                  />
                  <div>
                    <h4
                      className="font-semibold text-card-foreground"
                      data-testid={`text-testimonial-name-${index}`}
                    >
                      {testimonial.name}
                    </h4>
                    <p
                      className="text-sm text-muted-foreground"
                      data-testid={`text-testimonial-role-${index}`}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3
            className="text-xl font-semibold text-foreground mb-8"
            data-testid="text-partners-title"
          >
            Trusted by Leading Brands
          </h3>
          <div
            className="flex flex-wrap justify-center items-center gap-8 opacity-60"
            data-testid="section-partner-logos"
          >
            {/* todo: remove mock functionality - replace with actual partner logos */}
            {['Tesla', 'SunPower', 'LG', 'Panasonic', 'Canadian Solar'].map((partner, index) => (
              <div
                key={partner}
                className="text-xl font-bold text-muted-foreground hover:text-foreground transition-colors"
                data-testid={`text-partner-${index}`}
              >
                {partner}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}