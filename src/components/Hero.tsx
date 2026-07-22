import React from "react";
import { ArrowRight, MessageSquare, ShieldCheck, Compass, Settings, Star, Wrench, Car, Gauge, Cog } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data";
import { motion } from "motion/react";
import AuroraBackground from "./AuroraBackground";

export default function Hero() {
  const handleScrollToSimulador = () => {
    const element = document.getElementById("simulador");
    if (element) {
      const offset = 80;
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

  return (
    <div className="relative bg-slate-950 text-white overflow-hidden min-h-[90vh] flex items-center">
      {/* Aurora Background Animation */}
      <AuroraBackground />

      {/* Floating elements */}
      <div className="absolute top-20 left-[10%] text-4xl opacity-20 animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "0s" }}><Wrench size={40} /></div>
      <div className="absolute top-1/3 right-[8%] text-4xl opacity-20 animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "1s" }}><Car size={36} /></div>
      <div className="absolute bottom-1/4 left-[5%] text-4xl opacity-20 animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "2s" }}><Gauge size={36} /></div>
      <div className="absolute top-1/2 left-1/2 text-4xl opacity-20 animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "3s" }}><Cog size={32} /></div>
      <div className="absolute bottom-1/3 right-[12%] text-4xl opacity-20 animate-float hidden lg:block pointer-events-none" style={{ animationDelay: "4s" }}><Wrench size={38} /></div>

      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-15 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1920&q=80')`,
        } as React.CSSProperties}
      />
      
      {/* Custom decorative grid mirroring the checkered tiles from the storefront photo */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 z-0" />

      {/* Main Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-20 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Promo Tag */}
            <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-3 py-1.5 text-xs text-orange-400 font-semibold uppercase tracking-wider shadow-inner">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              Oficina Mecânica Especializada em Rolândia - PR
            </div>

            {/* Core Message heading */}
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.1] text-white">
              O cuidado que seu carro merece, a <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 bg-[length:200%_auto] animate-gradient">segurança</span> que você precisa.
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              Na <span className="font-bold text-white">Skapollandia Auto Center</span>, combinamos tecnologia de ponta, peças genuínas e mão de obra certificada para diagnosticar e ajustar seu carro com precisão cirúrgica. 
            </p>

            {/* Highlights checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-md pt-2 text-xs md:text-sm text-slate-300">
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/50 py-2 px-3 rounded-xl">
                <Compass className="text-orange-500 flex-shrink-0" size={16} />
                <span>Alinhamento Computadorizado 3D</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/50 py-2 px-3 rounded-xl">
                <ShieldCheck className="text-orange-500 flex-shrink-0" size={16} />
                <span>Garantia de Serviço e Peças</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/50 py-2 px-3 rounded-xl">
                <Settings className="text-orange-500 flex-shrink-0" size={16} />
                <span>Suspensão e Freios de Alta Precisão</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/50 py-2 px-3 rounded-xl">
                <span className="text-orange-500 font-black text-base flex-shrink-0">🛠️</span>
                <span>Líder em Escapamentos na Região</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-4">
              <button
                onClick={handleScrollToSimulador}
                className="bg-orange-500 hover:bg-orange-600 text-white font-display font-black text-xs uppercase tracking-widest py-4 px-8 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                Simular Orçamento Grátis
                <ArrowRight size={15} className="group-hover:translate-x-1 transition duration-300" />
              </button>
              
              <a
                href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=Olá%20Skapollandia!%20Gostaria%20de%20solicitar%20um%20orçamento%20para%20meu%20veículo.%20Vi%20o%20site%20de%20vocês.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 font-display font-black text-xs uppercase tracking-widest py-4 px-8 rounded-full shadow-md transition-all duration-300 flex items-center justify-center gap-2"
              >
                <MessageSquare size={15} className="text-emerald-500 animate-pulse" />
                Chamar no WhatsApp
              </a>
            </div>

            {/* Mini Trust Pilot stats */}
            <div className="flex items-center gap-3 pt-6 border-t border-slate-900 w-full">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <p className="text-xs text-slate-400">
                <span className="text-white font-bold">5.0 de 5</span> baseado em mais de <span className="text-white font-bold">340 avaliações</span> de clientes em Rolândia.
              </p>
            </div>
          </div>

          {/* Graphical Right Column (Visual Card overlay demonstrating high quality) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Glowing Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-blue-500/10 rounded-[2.5rem] filter blur-xl opacity-80" />
            
            {/* Interactive Hero Box - Represents a sleek dashboard interface */}
            <div className="relative bg-slate-900/80 border border-slate-800 p-6 md:p-8 rounded-[2.5rem] shadow-2xl backdrop-blur-md w-full max-w-sm flex flex-col gap-6">
              
              {/* Dynamic Status bar */}
              <div className="flex justify-between items-center bg-slate-950 p-3.5 rounded-2xl border border-slate-800/80">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <span className="block w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                    <span className="absolute inset-0 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 leading-none">Oficina Aberta</p>
                    <p className="text-xs font-bold text-white leading-tight">Atendendo Agora</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 leading-none">WhatsApp</p>
                  <p className="text-xs font-bold text-orange-400 leading-tight">Resposta Rápida</p>
                </div>
              </div>

              {/* Main Illustration Area */}
              <div className="relative h-44 rounded-2xl overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&w=600&q=80" 
                  alt="Alinhamento e Pneus de Alta Precisão"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Storefront-like Orange Tiles representation border decoration */}
                <div className="absolute top-3 left-3 bg-slate-950/95 text-[10px] font-display font-black uppercase tracking-wider text-orange-400 border border-orange-500/30 px-2.5 py-1 rounded-md shadow-lg">
                  Equipamento 3D
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                <p className="absolute bottom-3 left-3 text-xs font-bold text-white">Alinhamento e Balanceamento em Rolândia</p>
              </div>

              {/* Promo Pitch list */}
              <div className="space-y-3 text-xs text-slate-300">
                <p className="font-semibold text-white uppercase tracking-wider text-[10px] text-slate-400">Porque nos escolher?</p>
                
                <div className="flex gap-2.5">
                  <div className="w-5 h-5 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500 font-bold flex-shrink-0 text-[10px]">
                    01
                  </div>
                  <p><strong>Preço Justo Sem Surpresas:</strong> Orçamento fechado aprovado antes de começar.</p>
                </div>

                <div className="flex gap-2.5">
                  <div className="w-5 h-5 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500 font-bold flex-shrink-0 text-[10px]">
                    02
                  </div>
                  <p><strong>Equipamentos Computadorizados:</strong> Tecnologia que evita erros humanos.</p>
                </div>

                <div className="flex gap-2.5">
                  <div className="w-5 h-5 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-500 font-bold flex-shrink-0 text-[10px]">
                    03
                  </div>
                  <p><strong>Rapidez Garantida:</strong> Serviços de alinhamento e óleo em menos de 1 hora.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
