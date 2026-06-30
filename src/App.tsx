import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import BudgetSimulator from "./components/BudgetSimulator";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloating from "./components/WhatsAppFloating";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Dynamic Header */}
      <Navbar />

      {/* Hero Welcome banner */}
      <Hero />

      {/* Services Grid & Auto Diagnostic Symptom Checker */}
      <Services />

      {/* Interactive Pricing Estimator & Lead Form */}
      <BudgetSimulator />

      {/* Authentic Store Story & Physical pillars */}
      <About />

      {/* Client reviews with fully functional mock review inputs */}
      <Reviews />

      {/* Dynamic Scheduling calendar & physical details */}
      <Contact />

      {/* Final signature footer */}
      <Footer />

      {/* Pulsing floating WhatsApp widget */}
      <WhatsAppFloating />
    </div>
  );
}
