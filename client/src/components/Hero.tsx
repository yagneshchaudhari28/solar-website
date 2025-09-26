import { motion } from "framer-motion";
import Button from "./Button";
import heroImage from "@assets/stock_images/modern_solar_panels__8f75e528.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern solar panels on residential roof"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-chart-2/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            data-testid="text-hero-headline"
          >
            Power Your Future with{" "}
            <span className="text-yellow-300">Clean Energy</span>
          </h1>
          
          <p
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
            data-testid="text-hero-subtitle"
          >
            Transform your home or business with professional solar panel installation. 
            Save money, reduce your carbon footprint, and enjoy reliable renewable energy 
            with our expert team and 24/7 support.
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              className="bg-yellow-500 text-black hover:bg-yellow-400 border-yellow-500"
              data-testid="button-get-free-quote"
              onClick={() => console.log('Get Free Quote clicked')}
            >
              Get a Free Quote
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white hover:bg-white hover:text-primary backdrop-blur-sm bg-white/10"
              data-testid="button-learn-more"
              onClick={() => console.log('Learn More clicked')}
            >
              Learn More
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 text-white/80 text-sm"
            data-testid="text-hero-stats"
          >
            <div className="flex flex-wrap justify-center gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">500+</div>
                <div>Installations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">15+</div>
                <div>Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">98%</div>
                <div>Customer Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}