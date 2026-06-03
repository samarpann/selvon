import React from "react";
import { Link } from "react-router-dom";
import { company } from "../../data/companyInfo";

const Navbar = () => {
  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-md">
      <div className="bg-primary text-white text-sm py-2 px-4 hidden md:flex justify-between items-center">
        <div className="flex gap-4">
          <span>{company.phones[0]}</span>
          <span>{company.emails[0]}</span>
        </div>
        <div>{company.workingHours}</div>
      </div>
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">
          Precision Control Instruments
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:text-accent">
            Home
          </Link>
          <Link to="/about" className="hover:text-accent">
            About
          </Link>
          <Link to="/products" className="hover:text-accent">
            Products
          </Link>
          <Link to="/clients" className="hover:text-accent">
            Clients
          </Link>

          <Link to="/blog" className="hover:text-accent">
            Blog
          </Link>
          <Link to="/contact" className="hover:text-accent">
            Contact
          </Link>
          <Link
            to="/enquire"
            className="bg-accent text-white px-4 py-2 rounded-md font-semibold hover:bg-accent-light transition"
          >
            Enquire Now
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
