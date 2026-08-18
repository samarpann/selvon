import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import WhatsAppButton from "./components/layout/WhatsAppButton";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Clients from "./pages/Clients";
import Industries from "./pages/Industries";

import Contact from "./pages/Contact";
import Enquire from "./pages/Enquire";

// Placeholder for other pages to avoid errors
const PlaceholderPage = ({ title }) => (
  <div className="pt-24 min-h-screen">
    <h1 className="text-3xl text-center">{title} Page under construction</h1>
  </div>
);

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/industries-we-serve" element={<Industries />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/enquire" element={<Enquire />} />
        <Route
          path="*"
          element={<PlaceholderPage title="404 Not Found" />}
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="flex flex-col min-h-screen overflow-hidden">
          <Navbar />
          <main className="flex-grow">
            <AnimatedRoutes />
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
