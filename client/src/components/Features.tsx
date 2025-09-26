import { motion } from "framer-motion";
import { Leaf, DollarSign, Sun, Headphones } from "lucide-react";
import Card from "./Card";

const features = [
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Reduce your carbon footprint with clean, renewable solar energy that helps protect our planet for future generations.",
    color: "text-primary"
  },
  {
    icon: DollarSign,
    title: "Cost Saving",
    description: "Lower your electricity bills significantly and enjoy long-term savings with our efficient solar panel systems.",
    color: "text-chart-2"
  },
  {
    icon: Sun,
    title: "Renewable Energy",
    description: "Harness the unlimited power of the sun with our state-of-the-art solar technology and expert installation.",
    color: "text-primary"
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Get round-the-clock customer support and maintenance services to ensure your solar system runs smoothly.",
    color: "text-chart-2"
  }
];

export default function Features() {
  return (
    <section className="py-16 bg-background">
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
            data-testid="text-features-title"
          >
            Why Choose Solar Energy?
          </h2>
          <p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            data-testid="text-features-subtitle"
          >
            Discover the benefits of switching to clean, renewable solar energy 
            with our professional installation and ongoing support services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-testid={`card-feature-${feature.title.toLowerCase().replace(' ', '-')}`}
            >
              <Card hover className="text-center h-full">
                <div className={`p-3 rounded-lg w-fit mx-auto mb-4 ${feature.color === 'text-primary' ? 'bg-primary/10' : 'bg-chart-2/10'}`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}