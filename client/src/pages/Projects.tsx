import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { MapPin, Calendar, Zap } from "lucide-react";
import project1 from "@assets/stock_images/solar_panel_installa_58d89989.jpg";
import project2 from "@assets/stock_images/solar_panel_installa_308608bc.jpg";
import project3 from "@assets/stock_images/solar_panel_installa_d6bffbde.jpg";
import project4 from "@assets/stock_images/solar_panel_installa_5238e042.jpg";
import project5 from "@assets/stock_images/solar_panel_installa_b5b81770.jpg";
import project6 from "@assets/stock_images/solar_panel_installa_85b30fda.jpg";

// todo: remove mock functionality
const projects = [
  {
    id: 1,
    title: "Modern Family Home",
    type: "Residential",
    location: "San Francisco, CA",
    capacity: "8.5 kW",
    year: "2024",
    image: project1,
    description: "Complete solar installation for a 2,500 sq ft family home with battery backup system."
  },
  {
    id: 2,
    title: "Tech Startup Office",
    type: "Commercial",
    location: "Austin, TX",
    capacity: "45 kW",
    year: "2024",
    image: project2,
    description: "Large-scale commercial installation powering a growing tech company's headquarters."
  },
  {
    id: 3,
    title: "Suburban Villa",
    type: "Residential", 
    location: "Phoenix, AZ",
    capacity: "12 kW",
    year: "2023",
    image: project3,
    description: "High-efficiency solar panels installed on a luxury home with pool heating integration."
  },
  {
    id: 4,
    title: "Manufacturing Plant",
    type: "Commercial",
    location: "Denver, CO",
    capacity: "250 kW",
    year: "2023",
    image: project4,
    description: "Industrial solar installation reducing energy costs by 70% for manufacturing operations."
  },
  {
    id: 5,
    title: "Eco-Friendly Home",
    type: "Residential",
    location: "Seattle, WA",
    capacity: "10 kW",
    year: "2023",
    image: project5,
    description: "Net-zero energy home with advanced monitoring and smart home integration."
  },
  {
    id: 6,
    title: "Shopping Center",
    type: "Commercial",
    location: "Miami, FL",
    capacity: "180 kW",
    year: "2022",
    image: project6,
    description: "Rooftop solar installation covering 80% of the shopping center's energy needs."
  }
];

export default function Projects() {
  const [filter, setFilter] = useState<"All" | "Residential" | "Commercial">("All");

  const filteredProjects = projects.filter(project => 
    filter === "All" || project.type === filter
  );

  const filterOptions = ["All", "Residential", "Commercial"];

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
                data-testid="text-projects-title"
              >
                Our Portfolio
              </h1>
              <p
                className="text-lg text-muted-foreground leading-relaxed"
                data-testid="text-projects-intro"
              >
                Explore our completed solar installations across residential and commercial properties. 
                Each project represents our commitment to quality and sustainable energy solutions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4"
            >
              {filterOptions.map((option) => (
                <Button
                  key={option}
                  variant={filter === option ? "primary" : "outline"}
                  onClick={() => {
                    setFilter(option as "All" | "Residential" | "Commercial");
                    console.log(`Filter changed to: ${option}`);
                  }}
                  data-testid={`button-filter-${option.toLowerCase()}`}
                >
                  {option}
                </Button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              key={filter} // This helps with re-animation when filter changes
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  data-testid={`card-project-${project.id}`}
                >
                  <Card hover className="h-full overflow-hidden">
                    <div className="aspect-video mb-4 overflow-hidden rounded-lg">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        data-testid={`img-project-${project.id}`}
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <h3
                          className="text-xl font-semibold text-card-foreground"
                          data-testid={`text-project-title-${project.id}`}
                        >
                          {project.title}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            project.type === "Residential" 
                              ? "bg-primary/10 text-primary" 
                              : "bg-chart-2/10 text-chart-2"
                          }`}
                          data-testid={`badge-project-type-${project.id}`}
                        >
                          {project.type}
                        </span>
                      </div>
                      
                      <p
                        className="text-muted-foreground text-sm leading-relaxed"
                        data-testid={`text-project-description-${project.id}`}
                      >
                        {project.description}
                      </p>
                      
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span data-testid={`text-project-location-${project.id}`}>
                            {project.location}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Zap className="w-4 h-4" />
                          <span data-testid={`text-project-capacity-${project.id}`}>
                            {project.capacity}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span data-testid={`text-project-year-${project.id}`}>
                            {project.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
            
            {filteredProjects.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <p className="text-muted-foreground text-lg">
                  No projects found for the selected filter.
                </p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2
                className="text-3xl md:text-4xl font-bold text-foreground mb-12"
                data-testid="text-stats-title"
              >
                Project Impact
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { number: "5,000+", label: "Installations Completed", icon: "🏠" },
                  { number: "50 MW", label: "Total Capacity Installed", icon: "⚡" },
                  { number: "12M lbs", label: "CO2 Emissions Prevented", icon: "🌱" }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    data-testid={`card-stat-${index}`}
                  >
                    <Card className="text-center">
                      <div className="text-4xl mb-4">{stat.icon}</div>
                      <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                      <p className="text-muted-foreground">{stat.label}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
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
                  Start Your Solar Journey
                </h2>
                <p
                  className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
                  data-testid="text-cta-subtitle"
                >
                  Join thousands of satisfied customers who have made the switch to clean energy. 
                  Your project could be our next success story.
                </p>
                <Button
                  size="lg"
                  data-testid="button-get-started"
                  onClick={() => console.log('Get Started clicked')}
                >
                  Get Started Today
                </Button>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}