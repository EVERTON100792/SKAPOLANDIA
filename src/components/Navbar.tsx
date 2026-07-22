import React, { useState, useEffect } from "react";
import { Phone, Menu, X, Clock, MapPin, MessageSquare } from "lucide-react";
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navLinks = [
    { name: "Serviços", id: "servicos" },
    { name: "Simulador de Orçamento", id: "simulador" },
    { name: "Sobre Nós", id: "sobre-nos" },
    { name: "Depoimentos", id: "depoimentos" },
    { name: "Agendamento", id: "agendamento" }
  ];

  return (
    <>
      {/* Top utility microbar */}
      <div className="bg-slate-950 text-slate-300 py-1.5 px-4 text-xs border-b border-slate-900 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-orange-500" />
              Seg - Sex: 08:00 às 18:00 | Sáb: 08:00 às 12:00
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-orange-500" />
              Rolândia - PR
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:4332561074`}
              className="hover:text-orange-400 transition flex items-center gap-1 font-semibold"
            >
              <Phone size={13} className="text-orange-500" />
              Ligar: {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <nav
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${
          isScrolled
            ? "bg-slate-950/80 backdrop-blur-xl shadow-lg border-b border-slate-900 py-3"
            : "bg-slate-950 py-5 border-b border-slate-900/50"
        }`}
      >
        {isScrolled && (
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-transparent to-blue-500/5 pointer-events-none" />
        )}
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo Brand with Checkerboard details reminiscent of storefront tiles */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center font-display font-black text-white text-base tracking-tighter shadow-md transition-transform duration-300 group-hover:scale-105">
              {/* Tile patterns */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:8px_8px] opacity-10" />
              SK
            </div>
            <div>
              <div className="flex items-baseline">
                <span className="font-display font-black text-xl tracking-tighter text-white">
                  SKAPOLLANDIA
                </span>
                <span className="font-display font-semibold text-[10px] text-orange-500 uppercase tracking-widest ml-1 hidden sm:inline">
                  Auto Center
                </span>
              </div>
              <p className="text-[10px] text-slate-400 leading-none tracking-tight">
                Rolândia - PR
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-slate-300 hover:text-orange-500 font-medium text-xs tracking-wide uppercase transition relative py-1 group cursor-pointer"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Contact Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=Olá%20Skapollandia!%20Vi%20o%20site%20e%20gostaria%20de%20tirar%20uma%20dúvida.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-md transition-all duration-300 flex items-center gap-1.5 hover:shadow-orange-500/25 hover:shadow-lg"
            >
              <MessageSquare size={14} />
              Orçamento Grátis
            </a>
          </div>

          {/* Mobile Hamburger menu */}
          <div className="lg:hidden flex items-center gap-3">
            <a
              href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 text-white p-2 rounded-full sm:hidden"
              aria-label="WhatsApp"
            >
              <MessageSquare size={16} />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 p-2 hover:text-white transition focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-slate-950 border-t border-slate-900 mt-3"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-left text-slate-300 hover:text-orange-500 font-semibold text-sm py-2 border-b border-slate-900 transition"
                  >
                    {link.name}
                  </button>
                ))}
                
                {/* Mobile utility links */}
                <div className="pt-4 space-y-3">
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Contato Direto</p>
                  <a
                    href={`tel:4332561074`}
                    className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition"
                  >
                    <Phone size={15} className="text-orange-500" />
                    {DISPLAY_PHONE}
                  </a>
                  <p className="text-[11px] text-slate-400">
                    Seg a Sex: 08:00 - 18:00 | Sábado: 08:00 - 12:00
                  </p>
                  
                  <a
                    href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=Olá%20Skapollandia!%20Gostaria%20de%20fazer%20um%20orçamento.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-sm uppercase tracking-wider py-3 px-4 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={16} />
                    Solicitar via WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
