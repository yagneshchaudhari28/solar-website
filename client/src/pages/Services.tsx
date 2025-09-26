import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { Home, Building, Wrench, Zap, Phone, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Solar",
    description: "Complete solar solutions for your home including consultation, design, installation, and monitoring.",
    features: ["Custom system design", "Premium solar panels", "Professional installation", "25-year warranty"],
    color: "text-primary"
  },
  {
    icon: Building,
    title: "Commercial Solar",
    description: "Scalable solar energy systems for businesses, warehouses, and large commercial properties.",
    features: ["Enterprise-grade systems", "ROI analysis", "Bulk pricing", "Tax incentive assistance"],
    color: "text-chart-2"
  },
  {
    icon: Wrench,
    title: "Maintenance",
    description: "Keep your solar system running at peak performance with our comprehensive maintenance services.",
    features: ["Annual inspections", "Performance monitoring", "Cleaning services", "Component replacement"],
    color: "text-primary"
  },
  {
    icon: Zap,
    title: "Installation",
    description: "Expert installation services by certified professionals with years of experience.",
    features: ["Licensed installers", "Safety compliance", "Quality materials", "Fast installation"],
    color: "text-chart-2"
  }
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "Free initial consultation to assess your energy needs and site conditions."
  },
  {
    step: "02", 
    title: "Design",
    description: "Custom system design optimized for your property and energy requirements."
  },
  {
    step: "03",
    title: "Installation",
    description: "Professional installation by certified technicians with minimal disruption."
  },
  {
    step: "04",
    title: "Activation",
    description: "System testing, grid connection, and 24/7 monitoring setup."
  }
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-b from-muted/50 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1
                className="text-4xl md:text-5xl font-bold text-foreground mb-6"
                data-testid="text-services-title"
              >
                Our Solar Services
              </h1>
              <p
                className="text-lg text-muted-foreground leading-relaxed"
                data-testid="text-services-intro"
              >
                From initial consultation to ongoing maintenance, we provide comprehensive 
                solar solutions tailored to your specific needs and budget.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`card-service-${service.title.toLowerCase().replace(' ', '-')}`}
                >
                  <Card hover className="h-full">
                    <div className="flex items-center mb-4">
                      <div className={`p-3 rounded-lg w-fit mr-4 ${service.color === 'text-primary' ? 'bg-primary/10' : 'bg-chart-2/10'}`}>
                        <service.icon className={`w-8 h-8 ${service.color}`} />
                      </div>
                      <h3 className="text-2xl font-semibold text-card-foreground">
                        {service.title}
                      </h3>
                    </div>
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center space-x-3"
                          data-testid={`text-feature-${index}-${featureIndex}`}
                        >
                          <CheckCircle className={`w-5 h-5 ${service.color} flex-shrink-0`} />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button
                      variant="outline"
                      className="w-full"
                      data-testid={`button-learn-more-${index}`}
                      onClick={() => console.log(`Learn more about ${service.title}`)}
                    >
                      Learn More
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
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
                data-testid="text-process-title"
              >
                Our Process
              </h2>
              <p
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
                data-testid="text-process-subtitle"
              >
                Simple, straightforward steps to get your solar system 
                installed and generating clean energy.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`card-process-${index}`}
                >
                  <Card className="text-center h-full">
                    <div className="text-4xl font-bold text-primary mb-4">{step.step}</div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Card className="p-12 bg-gradient-to-r from-primary/5 to-chart-2/5">
                <h2
                  className="text-3xl md:text-4xl font-bold text-foreground mb-4"
                  data-testid="text-cta-title"
                >
                  Ready to Go Solar?
                </h2>
                <p
                  className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
                  data-testid="text-cta-subtitle"
                >
                  Get started with a free consultation and see how much you can save 
                  with solar energy. Our experts are ready to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    data-testid="button-get-quote"
                    onClick={() => console.log('Get Free Quote clicked')}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Get Free Quote
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    data-testid="button-call-now"
                    onClick={() => console.log('Call Now clicked')}
                  >
                    Call (555) 123-SOLAR
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}