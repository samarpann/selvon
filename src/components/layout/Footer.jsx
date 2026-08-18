import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { company } from "../../data/companyInfo";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Footer = () => {
  return (
    <footer className="bg-dark text-neutral pt-20 pb-10 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
        >
          {/* Company Info */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-3 mb-6">
              <img src="/images/logo.png" alt="Precision Control Instruments Logo" className="h-10 w-auto bg-white p-1 rounded-md" />
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-white tracking-tight leading-tight">
                  Precision Control<br/>Instruments
                </span>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {company.tagline}
            </p>
            <div className="flex gap-4">
              {Object.entries(company.social).map(([platform, url]) => (
                <motion.a
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white capitalize text-sm"
                >
                  {platform[0]}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white transition-colors">
                  Our Products
                </Link>
              </li>
              <li>
                <Link to="/clients" className="text-gray-400 hover:text-white transition-colors">
                  Clients
                </Link>
              </li>
              <li>
                <Link to="/industries-we-serve" className="text-gray-400 hover:text-white transition-colors">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Products Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold text-white mb-6">Key Products</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/products/servo-controlled-voltage-stabilizer" className="text-gray-400 hover:text-white transition-colors">
                  Servo Stabilizer
                </Link>
              </li>
              <li>
                <Link to="/products/lt-isolation-transformer" className="text-gray-400 hover:text-white transition-colors">
                  Isolation Transformer
                </Link>
              </li>
              <li>
                <Link to="/products/online-ups" className="text-gray-400 hover:text-white transition-colors">
                  Online UPS
                </Link>
              </li>
              <li>
                <Link to="/products/apfc-panel" className="text-gray-400 hover:text-white transition-colors">
                  APFC Panel
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 group cursor-pointer">
                <motion.span whileHover={{ scale: 1.2 }} className="mt-1 flex-shrink-0 text-primary">📍</motion.span>
                <span className="group-hover:text-white transition-colors">{company.address}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 group cursor-pointer">
                <motion.span whileHover={{ scale: 1.2 }} className="text-primary">📞</motion.span>
                <span className="group-hover:text-white transition-colors">{company.phones[0]}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 group cursor-pointer">
                <motion.span whileHover={{ scale: 1.2 }} className="text-primary">✉️</motion.span>
                <span className="group-hover:text-white transition-colors">{company.emails[0]}</span>
              </li>
              {company.gst && (
                <li className="flex items-center gap-3 text-gray-400 group cursor-pointer">
                  <motion.span whileHover={{ scale: 1.2 }} className="text-primary">🏢</motion.span>
                  <span className="group-hover:text-white transition-colors">GST NO. {company.gst}</span>
                </li>
              )}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500"
        >
          <p>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
