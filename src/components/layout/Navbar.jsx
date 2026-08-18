import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { company } from "../../data/companyInfo";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Products", path: "/products" },
  {
    name: "Clients",
    path: "/clients",
    dropdown: [
      { name: "All Clients", path: "/clients" },
      { name: "Industries We Serve", path: "/industries-we-serve" },
    ],
  },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    if (latest > 150 && latest > previous) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed w-full top-0 z-50 transition-colors duration-300 ${
        isScrolled ? "glass shadow-md" : "bg-white"
      }`}
    >
      <div className="bg-primary text-white text-xs md:text-sm py-2 px-4 hidden md:flex justify-between items-center">
        <div className="flex gap-4">
          <span>{company.phones[0]}</span>
          <span>{company.emails[0]}</span>
        </div>
        <div>{company.workingHours}</div>
      </div>
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <img src="/images/logo.png" alt="Precision Control Instruments Logo" className="h-10 w-auto" />
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-primary tracking-tight leading-tight">
              Precision Control Instruments
            </span>
            <span className="text-[0.65rem] font-bold text-accent tracking-widest uppercase">
              Powering Industries
            </span>
          </div>
        </Link>
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => {
            if (link.dropdown) {
              const isActive = location.pathname === link.path || link.dropdown.some(item => location.pathname === item.path);
              return (
                <div key={link.name} className="relative group py-2 cursor-pointer">
                  <div className="flex items-center gap-1 text-dark font-medium group-hover:text-primary transition-colors">
                    <span>{link.name}</span>
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="underline"
                      className="absolute left-0 top-full block h-[2px] w-full bg-primary"
                    />
                  )}
                  {/* Dropdown Menu */}
                  <div className="absolute left-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    {link.dropdown.map((subLink) => (
                      <Link
                        key={subLink.name}
                        to={subLink.path}
                        className={`block px-4 py-2 text-sm transition-colors ${
                          location.pathname === subLink.path
                            ? "bg-primary text-white"
                            : "text-dark hover:bg-neutral hover:text-primary"
                        }`}
                      >
                        {subLink.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                to={link.path}
                className="relative group text-dark font-medium transition-colors hover:text-primary"
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 top-full block h-[2px] w-full bg-primary"
                  />
                )}
                <span className="absolute left-0 top-full block h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full opacity-50" />
              </Link>
            );
          })}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/enquire"
              className="bg-accent text-dark px-5 py-2.5 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
            >
              Enquire Now
            </Link>
          </motion.div>
        </div>
      </nav>
    </motion.header>
  );
};

export default Navbar;
