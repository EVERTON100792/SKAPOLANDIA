import React from "react";
import { CheckCircle2, Award, Clock, Users, Wrench } from "lucide-react";
import { ADDRESS, DISPLAY_PHONE } from "../data";

export default function About() {
  const pillars = [
    {
      icon: <Award className="text-orange-500 flex-shrink-0" size={24} />,
      title: "Garantia de Qualidade",
      description: "Utilizamos apenas peças homologadas e originais com garantia formal de fábrica e de serviço executado."
    },
    {
      icon: <Wrench className="text-orange-500 flex-shrink-0" size={24} />,
      title: "Tecnologia Avançada",
      description: "Equipamentos de alinhamento computadorizado de última geração que detectam desvios milimétricos."
    },
    {
      icon: <Clock className="text-orange-500 flex-shrink-0" size={24} />,
      title: "Atendimento Express",
      description: "Prezamos pelo seu tempo. Serviços de alinhamento, balanceamento e manutenção com agendamento pontual."
    },
    {
      icon: <Users className="text-orange-500 flex-shrink-0" size={24} />,
      title: "Equipe Certificada",
      description: "Mecânicos altamente qualificados e constantemente treinados para lidar com veículos nacionais e importados."
    }
  ];

  return (
    <section id="sobre-nos" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative backdrop elements matching store colors */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-blue-50/60 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-orange-50/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image & Storefront Graphic Column (Left) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-slate-900 group">
              {/* Main Background representing their recognizable shop */}
              <img 
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80" 
                alt="Skapollandia Auto Center - Oficina Mecânica em Rolândia" 
                className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-85" />
              
              {/* Float Badge overlay with their recognizable color block (Blue / Orange) */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-900/95 border border-slate-800 p-5 rounded-2xl backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                  <span className="font-display font-black text-xs text-orange-500 uppercase tracking-widest">Loja Física Autêntica</span>
                  <span className="text-emerald-500 text-xs font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    Rolândia - PR
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Reconhecido pela fachada tradicional azul e laranja, o <strong>Skapollandia Auto Center</strong> é o ponto de encontro de motoristas que exigem o melhor cuidado em escapamentos, freio, suspensão, alinhamento e balanceamento na região do norte do Paraná.
                </p>
              </div>

              {/* Decorative tile patterns in the background mirroring storefront check patterns */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center font-display font-black text-white text-sm shadow-md">
                SK
              </div>
            </div>
          </div>

          {/* Texts Column (Right) */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-orange-500 font-display font-black text-xs uppercase tracking-widest">Sua Melhor Opção</p>
            <h2 className="font-display font-black text-3xl md:text-4xl tracking-tight text-slate-900">
              Mais de uma década cuidando da segurança de sua família no trânsito.
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Fundado com o compromisso de trazer transparência e precisão técnica para Rolândia, o <strong>Skapollandia Auto Center</strong> se destaca como referência em serviços mecânicos. Nosso propósito é ir além de uma oficina convencional: oferecemos explicações detalhadas, diagnósticos confiáveis e cobramos apenas o valor justo pelos serviços necessários.
            </p>

            <div className="border-t border-slate-100 pt-6 my-6">
              <p className="font-display font-bold text-xs uppercase text-slate-400 mb-4 tracking-wider">Nossos Pilares Fundamentais</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {pillars.map((pillar, idx) => (
                  <div key={idx} className="flex gap-3.5 items-start">
                    <div className="bg-orange-50 p-2.5 rounded-xl text-orange-500">
                      {pillar.icon}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-900 leading-snug">
                        {pillar.title}
                      </h4>
                      <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick action detail calling card */}
            <div className="bg-slate-950 text-white rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-900 relative overflow-hidden">
              {/* Checkerboard tile styling overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:16px_16px] opacity-5 pointer-events-none" />
              
              <div className="z-10">
                <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest">Contato Imediato</p>
                <p className="text-base font-bold font-display mt-0.5">Dúvidas? Ligue para nós hoje mesmo!</p>
                <p className="text-xs text-slate-400 mt-1">{ADDRESS}</p>
              </div>
              <a 
                href={`tel:4332561074`}
                className="bg-orange-500 hover:bg-orange-600 text-white font-display font-black text-xs uppercase tracking-widest py-3 px-6 rounded-full shadow-md transition duration-300 flex items-center justify-center gap-1.5 z-10 whitespace-nowrap"
              >
                📞 {DISPLAY_PHONE}
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
