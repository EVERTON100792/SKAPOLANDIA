import React, { useState, useEffect } from "react";
import { Check, Info, MessageSquare, RefreshCw, Sparkles, DollarSign, Car } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data";
import { motion } from "motion/react";

interface ServiceOption {
  id: string;
  name: string;
  priceMin: number;
  priceMax: number;
  description: string;
}

export default function BudgetSimulator() {
  const [carCategory, setCarCategory] = useState<"compact" | "sedan" | "suv" | "pickup">("compact");
  const [carBrand, setCarBrand] = useState("");
  const [carModel, setCarModel] = useState("");
  const [carYear, setCarYear] = useState("2018");
  
  // Custom option pricing ranges
  const SERVICE_OPTIONS: ServiceOption[] = [
    { id: "alinhamento", name: "Alinhamento Computadorizado", priceMin: 70, priceMax: 150, description: "Regulagem geométrica precisa do veículo" },
    { id: "balanceamento", name: "Balanceamento", priceMin: 40, priceMax: 120, description: "Equilíbrio eletrônico para eliminar vibrações" },
    { id: "freio", name: "Manutenção de Freio", priceMin: 80, priceMax: 600, description: "Substituição de pastilhas, discos e fluidos de freio" },
    { id: "suspensao", name: "Manutenção de Suspensão", priceMin: 150, priceMax: 1200, description: "Substituição de amortecedores, molas, buchas e pivôs" },
    { id: "escapamento", name: "Reparo de Escapamentos", priceMin: 120, priceMax: 850, description: "Solda e troca de abafadores, silenciosos e catalisadores" }
  ];

  const [selectedIds, setSelectedIds] = useState<string[]>(["alinhamento", "balanceamento"]);
  const [minTotal, setMinTotal] = useState(0);
  const [maxTotal, setMaxTotal] = useState(0);

  // Multipliers based on car type complexity
  const getMultiplier = () => {
    switch (carCategory) {
      case "sedan": return 1.15; // +15%
      case "suv": return 1.35;   // +35%
      case "pickup": return 1.5;   // +50%
      default: return 1.0;       // Compact/Base
    }
  };

  useEffect(() => {
    let min = 0;
    let max = 0;
    const mult = getMultiplier();

    SERVICE_OPTIONS.forEach(opt => {
      if (selectedIds.includes(opt.id)) {
        min += opt.priceMin * mult;
        max += opt.priceMax * mult;
      }
    });

    setMinTotal(Math.round(min));
    setMaxTotal(Math.round(max));
  }, [carCategory, selectedIds]);

  const toggleOption = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const resetSimulator = () => {
    setSelectedIds(["alinhamento", "balanceamento"]);
    setCarCategory("compact");
    setCarBrand("");
    setCarModel("");
    setCarYear("2018");
  };

  const getCarCategoryLabel = () => {
    switch (carCategory) {
      case "compact": return "Hatch / Compacto";
      case "sedan": return "Sedan / Médio";
      case "suv": return "SUV / Crossover";
      case "pickup": return "Pickup / Grande";
    }
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedServicesNames = SERVICE_OPTIONS
      .filter(opt => selectedIds.includes(opt.id))
      .map(opt => `- ${opt.name}`)
      .join("\n");

    const vehicleText = `${carBrand || "Marca não informada"} ${carModel || "Modelo não informado"} (${carYear})`;
    
    const message = `Olá Skapollandia! Gostaria de fazer um orçamento com vocês. Simulei no site de vocês o seguinte plano de serviços:

*Veículo:* ${vehicleText}
*Categoria:* ${getCarCategoryLabel()}

*Serviços Selecionados:*
${selectedServicesNames}

*Estimativa de Valores no Site:* entre R$ ${minTotal} e R$ ${maxTotal}

Vocês têm horário disponível para uma avaliação e confirmação do orçamento hoje ou amanhã?`;

    const encoded = encodeURIComponent(message);
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`, "_blank");
  };

  return (
    <section id="simulador" className="py-24 bg-slate-950 text-white relative">
      {/* Visual reference to the checkered orange and blue storefront in layout */}
      <div className="absolute top-0 left-0 w-full h-1 bg-[repeating-linear-gradient(45deg,#f97316,#f97316_10px,#1e293b_10px,#1e293b_20px)] opacity-60" />
      
      {/* Decorative backdrop elements */}
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-orange-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-orange-500 font-display font-black text-xs uppercase tracking-widest mb-3">Simulação Transparente</p>
          <h2 className="font-display font-black text-3xl md:text-4xl tracking-tight mb-4 text-white">
            Simulador de Orçamento Rápido
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Selecione o porte do seu veículo, os serviços desejados e tenha uma estimativa instantânea. Envie diretamente para nosso WhatsApp para reservar seu horário!
          </p>
        </div>

        {/* Simulator Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Inputs Column (Left) */}
          <div className="lg:col-span-7 bg-slate-900/60 border border-slate-800 p-6 md:p-8 rounded-[2rem] backdrop-blur-md">
            <form onSubmit={handleSendWhatsApp} className="space-y-6">
              
              {/* Step 1: Car Category */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-3 tracking-wider">
                  1. Selecione o Porte do Veículo
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(["compact", "sedan", "suv", "pickup"] as const).map((cat) => {
                    const active = carCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCarCategory(cat)}
                        className={`py-3 px-4 rounded-xl flex flex-col items-center justify-center text-center transition-all duration-300 border ${
                          active
                            ? "bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/10"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                        }`}
                      >
                        <Car size={20} className={active ? "text-white" : "text-slate-400"} />
                        <span className="text-[10px] uppercase font-bold mt-2 font-display">
                          {cat === "compact" && "Compacto"}
                          {cat === "sedan" && "Sedan"}
                          {cat === "suv" && "SUV / Jeep"}
                          {cat === "pickup" && "Pickup"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Brand, Model, Year */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                    Marca do Carro
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Honda, Toyota, Fiat"
                    value={carBrand}
                    onChange={(e) => setCarBrand(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3 py-2.5 text-xs focus:outline-none transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                    Modelo do Carro
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Civic, Corolla, Uno"
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3 py-2.5 text-xs focus:outline-none transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                    Ano
                  </label>
                  <select
                    value={carYear}
                    onChange={(e) => setCarYear(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3 py-2.5 text-xs focus:outline-none transition"
                  >
                    {Array.from({ length: 26 }, (_, i) => 2026 - i).map((y) => (
                      <option key={y} value={y} className="bg-slate-950 text-slate-100">
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 3: Checkbox Services selection */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                    2. Escolha os Serviços Desejados
                  </label>
                  <button
                    type="button"
                    onClick={resetSimulator}
                    className="text-[10px] text-slate-500 hover:text-orange-400 transition flex items-center gap-1 uppercase font-bold"
                  >
                    <RefreshCw size={10} /> Reiniciar
                  </button>
                </div>

                <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                  {SERVICE_OPTIONS.map((opt) => {
                    const isSelected = selectedIds.includes(opt.id);
                    const isFree = opt.priceMin === 0;
                    return (
                      <div
                        key={opt.id}
                        onClick={() => toggleOption(opt.id)}
                        className={`p-3.5 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? "bg-slate-950 border-orange-500/40 text-white"
                            : "bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center transition-all ${
                            isSelected ? "bg-orange-500 text-white" : "border border-slate-700 bg-transparent"
                          }`}>
                            {isSelected && <Check size={12} strokeWidth={3} />}
                          </div>
                          <div>
                            <h4 className={`text-xs font-bold leading-tight ${isSelected ? "text-white" : "text-slate-300"}`}>
                              {opt.name}
                            </h4>
                            <p className="text-[10px] text-slate-500 leading-snug mt-0.5">
                              {opt.description}
                            </p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          {isFree ? (
                            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                              Cortesia
                            </span>
                          ) : (
                            <span className={`text-xs font-mono font-extrabold ${isSelected ? "text-orange-400" : "text-slate-400"}`}>
                              R$ {Math.round(opt.priceMin * getMultiplier())} - R$ {Math.round(opt.priceMax * getMultiplier())}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </form>
          </div>

          {/* Dynamic Result Column (Right) */}
          <div className="lg:col-span-5 flex flex-col h-full justify-between gap-6">
            
            {/* Visual breakdown card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-6 md:p-8 rounded-[2rem] flex flex-col justify-between h-full shadow-2xl relative overflow-hidden">
              {/* Stores blue & orange brand borders */}
              <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-blue-500 to-orange-500" />
              
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-bold uppercase text-orange-400 tracking-widest flex items-center gap-1.5">
                    <Sparkles size={12} className="animate-spin text-orange-500" /> Estimativa de Orçamento
                  </p>
                  <h3 className="font-display font-black text-xl text-white mt-1">
                    Plano de Serviços Customizado
                  </h3>
                </div>

                {/* Main Total Big display */}
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800/80 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#f97316_0.5px,transparent_0.5px)] [background-size:12px_12px] opacity-5" />
                  
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Valor Estimado Sugerido</p>
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    <span className="text-sm font-semibold text-slate-400">R$</span>
                    <span className="text-3xl md:text-4xl font-mono font-black text-orange-500">
                      {selectedIds.length > 0 ? `${minTotal} ~ ${maxTotal}` : "0"}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">
                    {selectedIds.length === 0 
                      ? "Nenhum serviço selecionado" 
                      : `Com base em ${selectedIds.length} serviço(s) para ${getCarCategoryLabel()}`}
                  </p>
                </div>

                {/* Selection lists brief */}
                <div className="space-y-3.5">
                  <p className="text-[10px] uppercase font-bold text-slate-500">Resumo do Plano</p>
                  <div className="space-y-2">
                    {SERVICE_OPTIONS.filter(opt => selectedIds.includes(opt.id)).map(opt => (
                      <div key={opt.id} className="flex justify-between items-center text-xs">
                        <span className="text-slate-300 truncate max-w-[200px] flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                          {opt.name}
                        </span>
                        <span className="font-mono text-slate-400 font-bold">
                          {opt.priceMin === 0 ? "Grátis" : `R$ ${Math.round(opt.priceMin * getMultiplier())}`}
                        </span>
                      </div>
                    ))}
                    {selectedIds.length === 0 && (
                      <p className="text-xs text-slate-500 italic">Por favor, selecione ao menos um serviço ao lado.</p>
                    )}
                  </div>
                </div>

                {/* Important notice */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 flex gap-2.5 text-slate-400 text-[10px] leading-relaxed">
                  <Info size={14} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <p>
                    <strong>Atenção:</strong> Esta simulação gera uma estimativa inicial. O valor real depende de peças específicas que o seu veículo utiliza. A confirmação do orçamento ocorre em nossa oficina, mas garantimos cobrir qualquer preço de concorrentes em Rolândia sob orçamento detalhado!
                  </p>
                </div>
              </div>

              {/* Action Button Send straight to WhatsApp */}
              <div className="pt-6 border-t border-slate-900 mt-6">
                <button
                  onClick={handleSendWhatsApp}
                  disabled={selectedIds.length === 0}
                  className={`w-full py-4 px-6 rounded-xl font-display font-black text-xs uppercase tracking-widest shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    selectedIds.length > 0
                      ? "bg-orange-500 hover:bg-orange-600 text-white cursor-pointer hover:shadow-orange-500/15 hover:shadow-xl"
                      : "bg-slate-800 text-slate-500 cursor-not-allowed"
                  }`}
                >
                  <MessageSquare size={16} />
                  Enviar Plano para o WhatsApp
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
