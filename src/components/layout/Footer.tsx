import { Building2, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-primary-500" />
              <span className="text-xl font-bold">TASA Real Estate</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted partner in finding premium properties and plots. 
              We specialize in residential, commercial, and investment properties 
              in Bangalore's prime locations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link 
                  to="/" 
                  className="text-gray-400 hover:text-primary-500 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/properties" 
                  className="text-gray-400 hover:text-primary-500 transition-colors"
                >
                  Properties
                </Link>
              </li>
              <li>
                <Link 
                  to="/properties?type=plot" 
                  className="text-gray-400 hover:text-primary-500 transition-colors"
                >
                  Plots
                </Link>
              </li>
              <li>
                <Link 
                  to="/properties?type=house" 
                  className="text-gray-400 hover:text-primary-500 transition-colors"
                >
                  Houses
                </Link>
              </li>
              <li>
                <Link 
                  to="/properties?type=commercial" 
                  className="text-gray-400 hover:text-primary-500 transition-colors"
                >
                  Commercial
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Property Sales</li>
              <li>Investment Consulting</li>
              <li>Legal Documentation</li>
              <li>Property Valuation</li>
              <li>Loan Assistance</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary-500 flex-shrink-0" />
                <span className="text-gray-400">
                  123 Brigade Road, Bangalore, Karnataka 560001
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary-500 flex-shrink-0" />
                <a 
                  href="tel:+918012345678" 
                  className="text-gray-400 hover:text-primary-500 transition-colors"
                >
                  +91 80123 45678
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary-500 flex-shrink-0" />
                <a 
                  href="mailto:info@tasarealestate.com" 
                  className="text-gray-400 hover:text-primary-500 transition-colors"
                >
                  info@tasarealestate.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} TASA Real Estate. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <a 
                href="/privacy" 
                className="text-gray-400 hover:text-primary-500 transition-colors"
              >
                Privacy Policy
              </a>
              <a 
                href="/terms" 
                className="text-gray-400 hover:text-primary-500 transition-colors"
              >
                Terms of Service
              </a>
              <a 
                href="/contact" 
                className="text-gray-400 hover:text-primary-500 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
