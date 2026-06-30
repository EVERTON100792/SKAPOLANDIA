import React, { useState } from "react";
import { ADDRESS, DISPLAY_PHONE, SERVICES, WHATSAPP_NUMBER } from "../data";
import { BookingState } from "../types";
import { MapPin, Phone, Mail, Clock, Calendar, MessageSquare, Check, HelpCircle, Compass, ShieldAlert } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carBrand, setCarBrand] = useState("");
  const [carModel, setCarModel] = useState("");
  const [serviceId, setServiceId] = useState("alinhamento");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");
  const [notes, setNotes] = useState("");
  
  const [isSuccess, setIsSuccess] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !carModel || !date || !time) return;

    const serviceName = SERVICES.find((s) => s.id === serviceId)?.name || serviceId;

    const message = `Olá Skapollandia! Gostaria de agendar um serviço pelo site:

*Cliente:* ${name}
*Telefone:* ${phone}

*Veículo:* ${carBrand ? `${carBrand} ` : ""}${carModel}
*Serviço:* ${serviceName}
*Data:* ${new Date(date).toLocaleDateString("pt-BR")}
*Hora:* ${time}

${notes ? `*Observações:* ${notes}` : ""}

Vocês têm disponibilidade para confirmar esse horário?`;

    const encoded = encodeURIComponent(message);
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`, "_blank");
    
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      // Reset form
      setName("");
      setPhone("");
      setCarBrand("");
      setCarModel("");
      setDate("");
      setNotes("");
    }, 4000);
  };

  const times = ["08:00", "09:00", "10:00", "11:00", "13:30", "14:30", "15:30", "16:30", "17:00"];

  return (
    <section id="agendamento" className="py-24 bg-slate-950 text-white relative">
      {/* Decorative Top Border Layout reminiscent of store tiles */}
      <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-orange-500 via-blue-500 to-orange-500 opacity-80" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-orange-500 font-display font-black text-xs uppercase tracking-widest mb-3">Agendamento Online</p>
          <h2 className="font-display font-black text-3xl md:text-4xl tracking-tight mb-4 text-white">
            Agende Seu Atendimento em Segundos
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Evite filas e esperas. Escolha a data, o horário e o serviço desejado. Nossa equipe confirmará seu agendamento diretamente no seu WhatsApp para maior comodidade.
          </p>
        </div>

        {/* Form and info split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Booking Form Card (Left) */}
          <div className="lg:col-span-7 bg-slate-900/50 border border-slate-800 p-6 md:p-8 rounded-[2.5rem] backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/5 rounded-full blur-[50px] pointer-events-none" />
            
            {isSuccess ? (
              <div className="py-16 text-center space-y-4 flex flex-col items-center justify-center h-full">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-2 animate-bounce">
                  <Check size={32} />
                </div>
                <h3 className="font-display font-black text-xl text-white">Solicitação de Agendamento Enviada!</h3>
                <p className="text-slate-400 text-xs md:text-sm max-w-md leading-relaxed">
                  Redirecionamos você para o WhatsApp da <strong>Skapollandia Auto Center</strong> para confirmar. Caso o WhatsApp não tenha aberto automaticamente, você pode falar conosco a qualquer momento no número <strong>{DISPLAY_PHONE}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-5">
                
                <div className="border-b border-slate-800/80 pb-3 mb-4 flex items-center gap-2">
                  <Calendar size={18} className="text-orange-500" />
                  <h3 className="font-display font-bold text-sm uppercase text-slate-300">Escolha os Detalhes da Visita</h3>
                </div>

                {/* Cliente details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Seu Nome</label>
                    <input
                      type="text"
                      placeholder="Ex: Roberto de Oliveira"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Telefone com DDD</label>
                    <input
                      type="tel"
                      placeholder="Ex: (43) 99999-9999"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition"
                      required
                    />
                  </div>
                </div>

                {/* Veículo details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Marca do Carro</label>
                    <input
                      type="text"
                      placeholder="Ex: Chevrolet, Fiat, Honda"
                      value={carBrand}
                      onChange={(e) => setCarBrand(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Modelo / Versão</label>
                    <input
                      type="text"
                      placeholder="Ex: Onix, Uno Mille, Civic EX"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition"
                      required
                    />
                  </div>
                </div>

                {/* Service and Date/Time */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-1">
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Serviço Principal</label>
                    <select
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3 py-2.5 text-xs focus:outline-none transition"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id} className="bg-slate-950 text-slate-100">
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Selecione o Dia</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3 py-2 text-xs focus:outline-none transition"
                      style={{ colorScheme: "dark" }}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Melhor Horário</label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3 py-2.5 text-xs focus:outline-none transition"
                    >
                      {times.map((t) => (
                        <option key={t} value={t} className="bg-slate-950 text-slate-100">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message notes */}
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Observações / Sintomas Adicionais (Opcional)</label>
                  <textarea
                    placeholder="Ex: Escapamento batendo ao passar em valetas, barulho ao frear ou na suspensão..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition resize-none"
                  />
                </div>

                {/* Submit trigger */}
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-display font-black text-xs uppercase tracking-widest py-4 rounded-xl shadow-lg transition duration-300 flex items-center justify-center gap-2 cursor-pointer hover:shadow-orange-500/10 hover:shadow-xl"
                >
                  <MessageSquare size={16} />
                  Solicitar Agendamento via WhatsApp
                </button>

                <p className="text-center text-[10px] text-slate-500">
                  *Nenhum pagamento é feito online. O acerto é realizado diretamente na oficina física após a execução do serviço.
                </p>

              </form>
            )}
          </div>

          {/* Business Info and Simulated Map (Right) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Direct Contacts List box */}
            <div className="bg-slate-900/40 border border-slate-800 p-6 md:p-8 rounded-[2rem]">
              <h3 className="font-display font-bold text-base text-white mb-6">Informações de Contato</h3>
              
              <div className="space-y-5 text-xs md:text-sm">
                
                <div className="flex gap-4 items-start">
                  <div className="bg-orange-500/10 p-2.5 rounded-xl text-orange-500 flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-300">Endereço Física</h4>
                    <p className="text-slate-400 mt-1 leading-relaxed">{ADDRESS}</p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-orange-400 hover:text-orange-300 transition font-bold mt-1 inline-block"
                    >
                      Ver no Google Maps ➔
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="bg-orange-500/10 p-2.5 rounded-xl text-orange-500 flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-300">Telefone e WhatsApp</h4>
                    <p className="text-slate-400 mt-1 leading-relaxed">Fixo: <strong>{DISPLAY_PHONE}</strong></p>
                    <p className="text-slate-400 leading-relaxed">Celular: <strong>{DISPLAY_PHONE}</strong></p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="bg-orange-500/10 p-2.5 rounded-xl text-orange-500 flex-shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-300">Horário de Funcionamento</h4>
                    <p className="text-slate-400 mt-1 leading-relaxed">Segunda a Sexta: <strong>08:00 às 18:00</strong></p>
                    <p className="text-slate-400 leading-relaxed">Sábado: <strong>08:00 às 12:00</strong></p>
                    <p className="text-slate-500 leading-relaxed">Domingos e Feriados: <em>Fechado</em></p>
                  </div>
                </div>

              </div>
            </div>

            {/* Stylized Simulated Map Component (Saves performance and provides beautiful themed look) */}
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-[2rem] h-60 overflow-hidden relative group">
              {/* Fake Blueprint Grid styling representational Map */}
              <div className="absolute inset-0 bg-slate-950 bg-[radial-gradient(#334155_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-60 z-0" />
              
              {/* Graphic Representation of Rolândia streets */}
              <div className="absolute top-1/2 left-0 w-full h-8 bg-slate-900 border-t border-b border-slate-800 transform -rotate-12 z-0" />
              <div className="absolute top-0 left-1/3 w-8 h-full bg-slate-900 border-l border-r border-slate-800 transform rotate-12 z-0" />
              <div className="absolute top-1/4 left-0 w-full h-6 bg-slate-900 border-t border-b border-slate-800 z-0" />
              
              {/* Street Label indicators */}
              <p className="absolute bottom-16 left-12 text-[9px] font-bold text-slate-600 uppercase tracking-widest transform -rotate-12 select-none">
                Av. Presidente Vargas
              </p>
              <p className="absolute top-12 right-12 text-[9px] font-bold text-slate-600 uppercase tracking-widest transform rotate-12 select-none">
                Rua Getúlio Vargas
              </p>

              {/* Pin indicator with glow representing Skapollandia Auto Center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <span className="block w-4 h-4 bg-orange-500 rounded-full animate-ping absolute" />
                <div className="w-10 h-10 bg-slate-950 border-2 border-orange-500 rounded-full flex items-center justify-center text-orange-500 shadow-xl relative z-10 hover:scale-110 transition duration-300">
                  <span className="text-[10px] font-black tracking-tighter">SK</span>
                </div>
                <div className="bg-slate-950/95 border border-slate-800 px-3 py-1.5 rounded-lg text-[10px] font-bold text-white mt-2 shadow-lg tracking-tight whitespace-nowrap z-10">
                  📍 Skapollandia Auto Center
                </div>
              </div>

              {/* Cover direction trigger link */}
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition flex items-end justify-center pb-4 z-20 text-xs text-orange-400 font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 duration-300"
              >
                Como Chegar 🚀
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
