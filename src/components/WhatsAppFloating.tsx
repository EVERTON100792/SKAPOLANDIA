import React, { useState, useEffect } from "react";
import { MessageSquare, Send, X, Phone } from "lucide-react";
import { WHATSAPP_NUMBER, DISPLAY_PHONE } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function WhatsAppFloating() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [customMsg, setCustomMsg] = useState("");

  useEffect(() => {
    // Show a welcoming tooltip 3 seconds after load to capture attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = (text: string) => {
    const encoded = encodeURIComponent(text || "Olá! Gostaria de fazer um orçamento para meu veículo.");
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`, "_blank");
  };

  const handleQuickOption = (option: string) => {
    let text = "";
    if (option === "orcamento") {
      text = "Olá! Gostaria de solicitar um orçamento para meu carro. Quais informações vocês precisam?";
    } else if (option === "agendamento") {
      text = "Olá! Gostaria de agendar uma revisão para meu veículo. Quais dias e horários vocês têm livres?";
    } else {
      text = "Olá! Tenho uma dúvida sobre os serviços da Skapollandia e gostaria de conversar.";
    }
    handleSendMessage(text);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="whatsapp-widget">
      {/* Tooltip / Chat Invitation Bubble */}
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mb-3 max-w-xs bg-slate-900 border border-slate-800 text-white p-4 rounded-2xl shadow-2xl relative"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-slate-400 hover:text-white transition"
              aria-label="Fechar"
            >
              <X size={14} />
            </button>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <p className="text-xs font-bold text-emerald-400 font-display">Atendimento Rápido</p>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Olá! Precisa alinhar seu carro ou quer trocar o escapamento? Fale conosco agora! 🛠️
            </p>
            <button
              onClick={() => {
                setIsOpen(true);
                setShowTooltip(false);
              }}
              className="mt-2 text-xs font-semibold text-orange-400 hover:text-orange-300 transition flex items-center gap-1"
            >
              Iniciar conversa <Send size={10} />
            </button>
            {/* Arrow */}
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-slate-900 border-r border-b border-slate-800 transform rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Interactive Chat Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-80 md:w-96 bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
          >
            {/* Header: Skapollandia Blue Branding */}
            <div className="bg-slate-950 p-4 text-white flex items-center justify-between relative">
              {/* Pattern representation of orange tiles from storefront */}
              <div className="absolute top-0 right-0 bottom-0 left-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
              
              <div className="flex items-center gap-3 z-10">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center font-display font-black text-white text-lg tracking-tighter">
                    SK
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm tracking-tight">Skapollandia Auto Center</h4>
                  <p className="text-[11px] text-slate-300 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    Online • Responde em instantes
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition z-10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="bg-slate-50 p-4 max-h-[320px] overflow-y-auto space-y-4">
              {/* Auto Message */}
              <div className="flex flex-col max-w-[85%] bg-white border border-slate-100 p-3.5 rounded-2xl rounded-tl-none shadow-sm text-slate-800 text-xs leading-relaxed">
                <p className="font-semibold text-slate-500 mb-1">Skapollandia Auto Center</p>
                Olá! Seja bem-vindo ao nosso atendimento digital. 🚘 
                <br /><br />
                Como podemos cuidar do seu veículo hoje? Selecione uma opção rápida abaixo ou digite sua dúvida.
              </div>

              {/* Quick suggestions */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => handleQuickOption("orcamento")}
                  className="w-full text-left bg-orange-50 hover:bg-orange-100 border border-orange-100 text-orange-950 px-3.5 py-2.5 rounded-xl text-xs font-medium transition flex items-center justify-between"
                >
                  <span>📋 Solicitar um Orçamento</span>
                  <span className="text-orange-400 text-[10px] bg-white px-1.5 py-0.5 rounded border border-orange-100 font-bold">Rápido</span>
                </button>
                <button
                  onClick={() => handleQuickOption("agendamento")}
                  className="w-full text-left bg-blue-50 hover:bg-blue-100 border border-blue-100 text-blue-950 px-3.5 py-2.5 rounded-xl text-xs font-medium transition flex items-center justify-between"
                >
                  <span>📅 Agendar Revisão / Alinhamento</span>
                  <span className="text-blue-400 text-[10px] bg-white px-1.5 py-0.5 rounded border border-blue-100 font-bold">Hoje</span>
                </button>
                <button
                  onClick={() => handleQuickOption("duvida")}
                  className="w-full text-left bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 px-3.5 py-2.5 rounded-xl text-xs font-medium transition flex items-center justify-between"
                >
                  <span>💬 Falar com um Técnico</span>
                  <Phone size={12} className="text-slate-400" />
                </button>
              </div>
            </div>

            {/* Footer Form */}
            <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
              <input
                type="text"
                placeholder="Escreva sua mensagem..."
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && customMsg.trim()) {
                    handleSendMessage(customMsg);
                    setCustomMsg("");
                  }
                }}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-orange-500 transition"
              />
              <button
                onClick={() => {
                  if (customMsg.trim()) {
                    handleSendMessage(customMsg);
                    setCustomMsg("");
                  }
                }}
                disabled={!customMsg.trim()}
                className={`p-2.5 rounded-full flex items-center justify-center transition ${
                  customMsg.trim() ? "bg-emerald-500 text-white shadow-md hover:bg-emerald-600" : "bg-slate-100 text-slate-400"
                }`}
                aria-label="Enviar"
              >
                <Send size={14} />
              </button>
            </div>
            
            {/* Quick Contact Info */}
            <div className="bg-slate-50 border-t border-slate-100 py-2 px-4 text-center">
              <p className="text-[10px] text-slate-400">
                Se preferir ligar: <span className="font-bold text-slate-600">{DISPLAY_PHONE}</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main WhatsApp Float Trigger Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setShowTooltip(false);
        }}
        className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center shadow-xl text-white hover:bg-emerald-600 transition duration-300 relative group animate-bounce"
        style={{ animationDuration: "3s" }}
        aria-label="Contatar via WhatsApp"
        id="whatsapp-float-btn"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 border-2 border-white rounded-full flex items-center justify-center text-[9px] font-black text-white animate-pulse">
          1
        </span>
        <MessageSquare size={26} className="group-hover:scale-110 transition duration-300" />
      </button>
    </div>
  );
}
