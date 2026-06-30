import React, { useState } from "react";
import { SERVICES, SYMPTOMS, WHATSAPP_NUMBER } from "../data";
import { Service, Symptom } from "../types";
import LucideIcon from "./LucideIcon";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, MessageSquare, Flame, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeTab, setActiveTab] = useState<"catalog" | "symptoms">("catalog");
  const [selectedSymptom, setSelectedSymptom] = useState<Symptom | null>(null);

  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
  };

  const handleSymptomSelect = (symptom: Symptom) => {
    setSelectedSymptom(symptom);
  };

  const getMatchingService = (serviceId: string) => {
    return SERVICES.find((s) => s.id === serviceId);
  };

  const sendWhatsAppServiceMsg = (serviceName: string) => {
    const text = `Olá Skapollandia! Gostaria de um orçamento para o serviço de ${serviceName}. Como funciona o agendamento?`;
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`, "_blank");
  };

  const sendWhatsAppSymptomMsg = (symptomName: string, serviceName: string) => {
    const text = `Olá! Meu carro está apresentando o seguinte sintoma: "${symptomName}". Vi no site que isso pode estar relacionado a ${serviceName}. Gostaria de agendar uma avaliação para verificar.`;
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="servicos" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Subtle store blueprint style layout accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-100/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-50/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-orange-500 font-display font-extrabold text-xs uppercase tracking-widest mb-3">Nossos Serviços</p>
          <h2 className="font-display font-black text-3xl md:text-4xl text-slate-900 tracking-tight mb-4">
            Especialistas em Manutenção Preventiva e Corretiva
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Equipamentos modernos e profissionais com ampla experiência para deixar seu carro alinhado, seguro e econômico. Escolha uma opção para ver detalhes ou verifique os sintomas do seu veículo.
          </p>

          {/* Catalog vs Symptoms tab selectors */}
          <div className="inline-flex bg-slate-200/60 p-1.5 rounded-2xl mt-8 border border-slate-200">
            <button
              onClick={() => {
                setActiveTab("catalog");
                setSelectedSymptom(null);
              }}
              className={`px-5 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 ${
                activeTab === "catalog"
                  ? "bg-slate-900 text-white shadow"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              🛠️ Catálogo de Serviços
            </button>
            <button
              onClick={() => {
                setActiveTab("symptoms");
                if (SYMPTOMS.length > 0) setSelectedSymptom(SYMPTOMS[0]);
              }}
              className={`px-5 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                activeTab === "symptoms"
                  ? "bg-slate-900 text-white shadow"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              🔍 Auto-Diagnóstico de Sintomas
            </button>
          </div>
        </div>

        {/* Catalog of Services Grid View */}
        <AnimatePresence mode="wait">
          {activeTab === "catalog" ? (
            <motion.div
              key="catalog"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  onClick={() => handleServiceClick(service)}
                  className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
                  id={`service-${service.id}`}
                >
                  <div>
                    {/* Icon section with orange circles reminiscent of storefront checkerboard orange highlights */}
                    <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center mb-5 group-hover:bg-orange-500 group-hover:text-white transition duration-300">
                      <LucideIcon name={service.iconName} size={22} />
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-900 mb-2 group-hover:text-orange-500 transition duration-300">
                      {service.name}
                    </h3>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                    <span className="text-[11px] text-slate-400 font-mono">
                      Sob Consulta
                    </span>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-orange-500 transition duration-300 flex items-center gap-1">
                      Ver detalhes
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition duration-300" />
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            /* Symptoms Diagnostics Tool Tab */
            <motion.div
              key="symptoms"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Symptom selector list (left) */}
              <div className="lg:col-span-5 space-y-3 max-h-[500px] overflow-y-auto pr-2">
                <p className="text-xs font-bold uppercase text-slate-400 mb-2 flex items-center gap-1.5">
                  <HelpCircle size={14} className="text-orange-500" /> O que você está sentindo no carro?
                </p>
                {SYMPTOMS.map((symptom) => (
                  <button
                    key={symptom.id}
                    onClick={() => handleSymptomSelect(symptom)}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-start gap-3 border ${
                      selectedSymptom?.id === symptom.id
                        ? "bg-slate-900 border-slate-900 text-white shadow-lg"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <div className={`p-2 rounded-xl mt-0.5 ${
                      selectedSymptom?.id === symptom.id ? "bg-orange-500 text-white" : "bg-slate-100 text-slate-600"
                    }`}>
                      <LucideIcon name={symptom.iconName} size={16} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-xs md:text-sm">{symptom.name}</h4>
                      <p className={`text-[11px] mt-0.5 leading-tight ${
                        selectedSymptom?.id === symptom.id ? "text-slate-300" : "text-slate-500"
                      }`}>
                        Clique para diagnosticar
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Diagnostic detail output card (right) */}
              <div className="lg:col-span-7">
                {selectedSymptom && (
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-md flex flex-col justify-between h-full relative overflow-hidden">
                    {/* Decorative border layout reminiscent of the storefront's blue structure and orange details */}
                    <div className="absolute top-0 right-0 bottom-0 w-1.5 bg-orange-500" />
                    
                    <div>
                      {/* Symptom Title banner */}
                      <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-5">
                        <span className="text-2xl">⚠️</span>
                        <div>
                          <p className="text-[10px] uppercase font-bold text-slate-400">Sintoma Selecionado</p>
                          <h3 className="font-display font-bold text-lg md:text-xl text-slate-900">
                            {selectedSymptom.name}
                          </h3>
                        </div>
                      </div>

                      {/* Diagnostic analysis */}
                      <p className="text-slate-700 text-xs md:text-sm leading-relaxed mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <strong>O que significa:</strong> {selectedSymptom.description}
                      </p>

                      {/* Recommend service linking */}
                      {getMatchingService(selectedSymptom.matchingServiceId) && (
                        <div className="mb-8">
                          <p className="text-[10px] uppercase font-bold text-slate-400 mb-3">Serviço Recomendado</p>
                          <div className="bg-slate-950 p-5 rounded-2xl text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white">
                                <LucideIcon name={getMatchingService(selectedSymptom.matchingServiceId)!.iconName} size={18} />
                              </div>
                              <div>
                                <h4 className="font-display font-bold text-sm text-white">
                                  {getMatchingService(selectedSymptom.matchingServiceId)!.name}
                                </h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                  {getMatchingService(selectedSymptom.matchingServiceId)!.description}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleServiceClick(getMatchingService(selectedSymptom.matchingServiceId)!)}
                              className="text-xs text-orange-400 hover:text-orange-300 font-bold flex items-center gap-1 transition"
                            >
                              Saber mais <ArrowRight size={14} />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Professional tip */}
                      <div className="bg-amber-50 border border-amber-200/60 p-4 rounded-2xl flex gap-3 text-xs text-amber-950 mb-8">
                        <span className="text-lg flex-shrink-0">💡</span>
                        <p className="leading-normal">
                          <strong>Dica Skapollandia:</strong> Ignorar esse sintoma pode sobrecarregar outras partes do veículo (como amortecedores e terminais de direção), encarecendo a manutenção futuramente. Agende uma avaliação gratuita em nossa oficina.
                        </p>
                      </div>
                    </div>

                    {/* Interactive button trigger to WhatsApp */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-slate-100">
                      <button
                        onClick={() => sendWhatsAppSymptomMsg(selectedSymptom.name, getMatchingService(selectedSymptom.matchingServiceId)?.name || "")}
                        className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-md transition duration-300 flex items-center justify-center gap-2"
                      >
                        <MessageSquare size={16} />
                        Agendar Avaliação Grátis no WhatsApp
                      </button>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase">Atendimento em Rolândia</span>
                    </div>

                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Service Detail Modal Popup */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            
            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-[2rem] shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-900 p-2 rounded-full hover:bg-slate-100 transition duration-300"
                aria-label="Fechar"
              >
                <X size={20} />
              </button>

              {/* Header Visual Cover */}
              <div className="bg-slate-950 p-6 md:p-8 text-white relative">
                {/* Decorative Pattern of Storefront Tiles */}
                <div className="absolute inset-0 bg-[radial-gradient(#f97316_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center text-white shadow">
                    <LucideIcon name={selectedService.iconName} size={26} />
                  </div>
                  <div>
                    <span className="text-[10px] text-orange-400 font-bold uppercase tracking-wider">Serviço Premium Skapollandia</span>
                    <h3 className="font-display font-black text-xl md:text-2xl text-white">
                      {selectedService.name}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Modal Description Content */}
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400 mb-2">Sobre o Serviço</h4>
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                    {selectedService.longDescription}
                  </p>
                </div>

                {/* What we check */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-bold text-slate-400">O que está incluído na revisão de {selectedService.name}:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="flex items-center gap-2 text-xs md:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="text-orange-500" />
                      <span>Diagnóstico computadorizado</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs md:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="text-orange-500" />
                      <span>Limpeza e lubrificação técnica</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs md:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="text-orange-500" />
                      <span>Peças homologadas com garantia</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs md:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="text-orange-500" />
                      <span>Profissionais especializados</span>
                    </div>
                  </div>
                </div>

                {/* Estimate info alert */}
                <div className="bg-blue-50 border border-blue-200/60 rounded-2xl p-4 text-xs text-blue-950 flex gap-3">
                  <span className="text-lg">ℹ️</span>
                  <p className="leading-relaxed">
                    <strong>Orçamento Customizado:</strong> Os preços variam de acordo com a marca, modelo e ano do seu carro. Faça uma simulação rápida no calculador de preços abaixo ou chame no WhatsApp para obter um preço fechado imediatamente.
                  </p>
                </div>

                {/* Buttons Footer */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-6 border-t border-slate-100">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-display font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl transition duration-300"
                  >
                    Voltar ao site
                  </button>
                  <button
                    onClick={() => {
                      sendWhatsAppServiceMsg(selectedService.name);
                      setSelectedService(null);
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-md transition duration-300 flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={16} />
                    Fazer Orçamento no WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
