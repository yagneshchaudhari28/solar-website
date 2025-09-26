import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";
import { Users, Target, Eye, Award } from "lucide-react";
import team1 from "@assets/stock_images/professional_busines_c4b6d1ad.jpg";
import team2 from "@assets/stock_images/professional_busines_63be447c.jpg";
import team3 from "@assets/stock_images/professional_busines_7a7dc3f9.jpg";
import team4 from "@assets/stock_images/professional_busines_72b75334.jpg";

// todo: remove mock functionality
const teamMembers = [
  {
    name: "John Smith",
    role: "CEO & Founder",
    image: team1,
    bio: "15+ years in renewable energy industry"
  },
  {
    name: "Sarah Davis",
    role: "Lead Engineer",
    image: team2,
    bio: "Expert in solar system design and optimization"
  },
  {
    name: "Mike Johnson",
    role: "Installation Manager",
    image: team3,
    bio: "Certified installer with 500+ projects completed"
  },
  {
    name: "Lisa Chen",
    role: "Customer Success",
    image: team4,
    bio: "Dedicated to exceptional customer experience"
  }
];

const companyValues = [
  {
    icon: Target,
    title: "Mission",
    description: "To accelerate the world's transition to sustainable energy through innovative solar solutions."
  },
  {
    icon: Eye,
    title: "Vision",
    description: "A future where every home and business is powered by clean, renewable energy."
  },
  {
    icon: Users,
    title: "Values",
    description: "Integrity, excellence, sustainability, and customer-first approach in everything we do."
  },
  {
    icon: Award,
    title: "Quality",
    description: "Uncompromising commitment to the highest standards in installation and service."
  }
];

const milestones = [
  { year: "2010", event: "Company founded with a vision for clean energy" },
  { year: "2012", event: "Completed first 100 residential installations" },
  { year: "2015", event: "Expanded to commercial solar projects" },
  { year: "2018", event: "Reached 1,000+ satisfied customers milestone" },
  { year: "2020", event: "Launched 24/7 monitoring and support services" },
  { year: "2024", event: "Over 5,000 installations and growing" }
];

export default function About() {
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
                data-testid="text-about-title"
              >
                About SolarPro
              </h1>
              <p
                className="text-lg text-muted-foreground leading-relaxed"
                data-testid="text-about-intro"
              >
                For over a decade, we've been pioneering the solar revolution, helping families 
                and businesses harness the power of the sun. Our commitment to excellence, 
                innovation, and sustainability drives everything we do.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {companyValues.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`card-value-${value.title.toLowerCase()}`}
                >
                  <Card className="text-center h-full">
                    <div className="p-3 bg-primary/10 rounded-lg w-fit mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Journey Timeline */}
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
                data-testid="text-journey-title"
              >
                Our Journey
              </h2>
              <p
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
                data-testid="text-journey-subtitle"
              >
                From humble beginnings to industry leadership, 
                here's how we've grown over the years.
              </p>
            </motion.div>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-primary"></div>
              
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                    data-testid={`timeline-item-${index}`}
                  >
                    <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <Card>
                        <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                        <p className="text-muted-foreground">{milestone.event}</p>
                      </Card>
                    </div>
                    
                    <div className="w-4 h-4 bg-primary rounded-full border-4 border-background relative z-10"></div>
                    
                    <div className="w-5/12"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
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
                data-testid="text-team-title"
              >
                Meet Our Team
              </h2>
              <p
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
                data-testid="text-team-subtitle"
              >
                Our experienced professionals are dedicated to providing you with 
                the best solar solutions and exceptional service.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`card-team-member-${index}`}
                >
                  <Card hover className="text-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                      data-testid={`img-team-${index}`}
                    />
                    <h3
                      className="text-xl font-semibold text-card-foreground mb-1"
                      data-testid={`text-team-name-${index}`}
                    >
                      {member.name}
                    </h3>
                    <p
                      className="text-primary font-medium mb-2"
                      data-testid={`text-team-role-${index}`}
                    >
                      {member.role}
                    </p>
                    <p
                      className="text-muted-foreground text-sm"
                      data-testid={`text-team-bio-${index}`}
                    >
                      {member.bio}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}