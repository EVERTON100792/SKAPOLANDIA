import React from "react";
import { DISPLAY_PHONE, ADDRESS, EMAIL } from "../data";
import { Mail, Phone, MapPin, Star, Shield, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 px-4 md:px-6 border-t border-slate-900 relative overflow-hidden">
      {/* Structural check pattern representing the shop storefront layout */}
      <div className="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.02] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-orange-500 flex items-center justify-center font-display font-black text-white text-sm shadow">
                SK
              </div>
              <span className="font-display font-black text-lg tracking-tighter text-white">
                SKAPOLLANDIA
              </span>
            </div>
            
            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              Mais de uma década servindo com integridade, precisão e honestidade em Rolândia - PR. Especialistas em escapamentos, freios, suspensão e geometria computadorizada 3D.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs text-slate-500">
              <Shield size={14} className="text-orange-500" />
              <span>Oficina Credenciada e Segura</span>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase text-white tracking-widest">Navegação</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#servicos" className="hover:text-orange-400 transition">Serviços</a>
              </li>
              <li>
                <a href="#simulador" className="hover:text-orange-400 transition">Simulador</a>
              </li>
              <li>
                <a href="#sobre-nos" className="hover:text-orange-400 transition">Sobre Nós</a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-orange-400 transition">Depoimentos</a>
              </li>
              <li>
                <a href="#agendamento" className="hover:text-orange-400 transition">Agendamento</a>
              </li>
            </ul>
          </div>

          {/* Specialties Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase text-white tracking-widest">Nossas Soluções</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-orange-500 rounded-full" />
                Alinhamento Computadorizado 3D
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-orange-500 rounded-full" />
                Troca de Escapamentos e Ponteiras
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-orange-500 rounded-full" />
                Revisão de Suspensão Completa
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-orange-500 rounded-full" />
                Manutenção de Discos e Pastilhas de Freio
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-orange-500 rounded-full" />
                Balanceamento de Rodas Alta Precisão
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-3 space-y-4 text-xs">
            <h4 className="font-display font-bold text-xs uppercase text-white tracking-widest">Atendimento</h4>
            <ul className="space-y-3">
              <li className="flex gap-2 items-start">
                <MapPin size={14} className="text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 leading-normal">{ADDRESS}</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone size={14} className="text-orange-500 flex-shrink-0" />
                <span className="text-slate-300 font-semibold">📞 {DISPLAY_PHONE}</span>
              </li>
              <li className="flex gap-2 items-center">
                <Mail size={14} className="text-orange-500 flex-shrink-0" />
                <span className="text-slate-400">{EMAIL}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom microbar copyright */}
        <div className="border-t border-slate-900 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} <strong>Skapollandia Auto Center</strong>. Todos os direitos reservados.
          </p>
          
          <div className="flex items-center gap-4">
            <p>
              Rolândia - PR | CNPJ sob consulta na oficina física.
            </p>
            <button
              onClick={handleScrollToTop}
              className="bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white p-2 rounded-full border border-slate-800 transition shadow cursor-pointer flex items-center gap-1"
              aria-label="Voltar para o topo"
            >
              <span className="text-[9px] uppercase font-bold pl-1">Topo</span> <ArrowUp size={12} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
