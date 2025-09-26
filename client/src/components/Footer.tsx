import { Link } from "wouter";
import { Sun, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" data-testid="link-footer-home">
              <div className="flex items-center space-x-2">
                <Sun className="w-8 h-8 text-primary" />
                <span className="text-2xl font-bold">SolarPro</span>
              </div>
            </Link>
            <p className="text-background/80 leading-relaxed">
              Leading provider of solar panel installation services. 
              Powering homes and businesses with clean, renewable energy solutions.
            </p>
            <div className="flex space-x-4">
              <button
                className="p-2 rounded-lg hover-elevate transition-all"
                data-testid="link-facebook"
                onClick={() => console.log('Facebook link clicked')}
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </button>
              <button
                className="p-2 rounded-lg hover-elevate transition-all"
                data-testid="link-twitter"
                onClick={() => console.log('Twitter link clicked')}
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </button>
              <button
                className="p-2 rounded-lg hover-elevate transition-all"
                data-testid="link-linkedin"
                onClick={() => console.log('LinkedIn link clicked')}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </button>
              <button
                className="p-2 rounded-lg hover-elevate transition-all"
                data-testid="link-instagram"
                onClick={() => console.log('Instagram link clicked')}
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="text-quick-links">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/projects", label: "Projects" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(' ', '-')}`}
                    className="text-background/80 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="text-services">
              Services
            </h3>
            <ul className="space-y-2">
              {[
                "Residential Solar",
                "Commercial Solar", 
                "Solar Maintenance",
                "System Installation",
                "Energy Consultation"
              ].map((service, index) => (
                <li key={service}>
                  <button
                    className="text-background/80 hover:text-background transition-colors text-left"
                    data-testid={`link-service-${index}`}
                    onClick={() => console.log(`${service} clicked`)}
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="text-contact-info">
              Contact Info
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary" />
                <span
                  className="text-background/80"
                  data-testid="text-phone"
                >
                  (555) 123-SOLAR
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary" />
                <span
                  className="text-background/80"
                  data-testid="text-email"
                >
                  info@solarpro.com
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <span
                  className="text-background/80"
                  data-testid="text-address"
                >
                  123 Solar Street<br />
                  Green City, GC 12345
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-background/60 text-sm" data-testid="text-copyright">
            © 2024 SolarPro. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button
              className="text-background/60 hover:text-background transition-colors text-sm"
              data-testid="link-privacy"
              onClick={() => console.log('Privacy Policy clicked')}
            >
              Privacy Policy
            </button>
            <button
              className="text-background/60 hover:text-background transition-colors text-sm"
              data-testid="link-terms"
              onClick={() => console.log('Terms of Service clicked')}
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}