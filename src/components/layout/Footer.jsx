import React from "react";
import { Link } from "react-router-dom";
import { company } from "../../data/companyInfo";

const Footer = () => {
  return (
    <footer className="bg-dark text-neutral pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h4 className="text-2xl font-bold text-white mb-6">
              Precision Control Instruments
            </h4>
            <p className="text-gray-400 mb-6">{company.tagline}</p>
            <div className="flex gap-4">
              {Object.entries(company.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white capitalize text-sm"
                >
                  {platform[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Our Products
                </Link>
              </li>
              <li>
                <Link
                  to="/clients"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Clients
                </Link>
              </li>

              <li>
                <Link
                  to="/blog"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Key Products</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/products/servo-controlled-voltage-stabilizer"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Servo Stabilizer
                </Link>
              </li>
              <li>
                <Link
                  to="/products/lt-isolation-transformer"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Isolation Transformer
                </Link>
              </li>
              <li>
                <Link
                  to="/products/online-ups"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Online UPS
                </Link>
              </li>
              <li>
                <Link
                  to="/products/apfc-panel"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  APFC Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <span className="mt-1 flex-shrink-0 text-accent">📍</span>
                <span>{company.address}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <span className="text-accent">📞</span>
                <span>{company.phones[0]}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <span className="text-accent">✉️</span>
                <span>{company.emails[0]}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. All rights
            reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
