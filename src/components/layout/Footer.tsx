import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background" role="contentinfo">
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-xl">Y</span>
              </div>
              <div>
                <span className="font-display font-semibold text-lg block">YFB Yoga</span>
                <span className="text-xs text-background/60">Foundation Bashundhara</span>
              </div>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Yoga Freehand Exercise and Meditation (YFM) is a complimentary health awareness exercise club promoting physical and mental well-being in Bashundhara, Dhaka.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-background/70 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-background/70 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-background/70 hover:text-primary transition-colors">
                  Yoga & Meditation Programs
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-background/70 hover:text-primary transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-background/70 hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Our Programs</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/programs" className="text-background/70 hover:text-primary transition-colors">
                  Daily Yoga Classes
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-background/70 hover:text-primary transition-colors">
                  Meditation Sessions
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-background/70 hover:text-primary transition-colors">
                  Freehand Exercise
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-background/70 hover:text-primary transition-colors">
                  Wellness Workshops
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Contact Info</h3>
            <address className="not-italic space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                  21 Afroza Begum Road, Block-I,<br />
                  Bashundhara R/A, Dhaka, Bangladesh
                </span>
              </div>
              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="tel:+8801716850590"
                  className="text-background/70 text-sm hover:text-primary transition-colors"
                >
                  +880 1716-850590
                </a>
              </div>
              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="mailto:info@yfb-yoga.com"
                  className="text-background/70 text-sm hover:text-primary transition-colors"
                >
                  info@yfb-yoga.com
                </a>
              </div>
              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span className="text-background/70 text-sm">
                  Daily: 6:00 AM - 8:00 AM
                </span>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">
              © {currentYear} YFB Yoga Foundation Bashundhara. All rights reserved.
            </p>
            <p className="text-background/60 text-sm">
              Yoga Center in Bashundhara, Dhaka | Meditation Center Bangladesh
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
