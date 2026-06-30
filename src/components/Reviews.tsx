import React, { useState } from "react";
import { INITIAL_REVIEWS } from "../data";
import { Review } from "../types";
import { Star, MessageSquare, Plus, PenTool, CheckCircle, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState("");
  const [carModel, setCarModel] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !carModel || !text) return;

    const newReview: Review = {
      id: `custom-${Date.now()}`,
      author,
      carModel,
      rating,
      text,
      date: new Date().toLocaleDateString("pt-BR")
    };

    setReviews([newReview, ...reviews]);
    setIsSuccess(true);
    
    // Clear form
    setAuthor("");
    setCarModel("");
    setRating(5);
    setText("");

    // Hide form after 3 seconds
    setTimeout(() => {
      setIsSuccess(false);
      setShowForm(false);
    }, 2500);
  };

  return (
    <section id="depoimentos" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decors */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-blue-100/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-orange-100/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16 max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-orange-500 font-display font-extrabold text-xs uppercase tracking-widest mb-3">Opinião de Quem Confia</p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-slate-900 tracking-tight">
              O que nossos clientes dizem
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-3">
              A satisfação dos nossos clientes de Rolândia e região é nosso principal combustível. Confira os relatos de quem já realizou serviços de freios, suspensão e alinhamento conosco.
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex-shrink-0 bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-md transition duration-300 flex items-center gap-2 cursor-pointer"
          >
            {showForm ? "Fechar Formulário" : "Deixar uma Avaliação"}
            <Plus size={16} className={`transform transition-transform ${showForm ? "rotate-45" : ""}`} />
          </button>
        </div>

        {/* Dynamic Expandable Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-12 max-w-2xl mx-auto bg-white border border-slate-200 rounded-[2rem] p-6 md:p-8 shadow-lg"
            >
              {isSuccess ? (
                <div className="py-8 flex flex-col items-center text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900">Avaliação enviada com sucesso!</h3>
                  <p className="text-slate-500 text-xs">Obrigado por compartilhar sua experiência na Skapollandia Auto Center.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-5">
                  <div className="flex items-center gap-2 mb-2 pb-3 border-b border-slate-100">
                    <PenTool size={18} className="text-orange-500" />
                    <h3 className="font-display font-bold text-base text-slate-900">Sua opinião é importante!</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Seu Nome Completo</label>
                      <input
                        type="text"
                        placeholder="Ex: Carlos Silva"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-800 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Marca / Modelo do Carro</label>
                      <input
                        type="text"
                        placeholder="Ex: Corolla 2021"
                        value={carModel}
                        onChange={(e) => setCarModel(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-800 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition"
                        required
                      />
                    </div>
                  </div>

                  {/* Rating select stars */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Sua Nota (1 a 5 estrelas)</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1 text-amber-400 hover:scale-110 transition duration-150"
                        >
                          <Star size={24} fill={star <= rating ? "currentColor" : "none"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Sua Mensagem</label>
                    <textarea
                      placeholder="Conte para nós como foi seu atendimento na Skapollandia..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      rows={3}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 text-slate-800 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow transition duration-300"
                  >
                    Publicar Avaliação
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, idx) => (
            <div
              key={review.id}
              className="bg-white border border-slate-200/80 p-6 md:p-8 rounded-[2rem] shadow-sm flex flex-col justify-between relative"
            >
              <div className="absolute top-6 right-8 text-slate-100 font-black text-6xl select-none leading-none pointer-events-none">
                ”
              </div>

              <div>
                {/* Rating stars */}
                <div className="flex text-amber-500 gap-0.5 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                  {[...Array(5 - review.rating)].map((_, i) => (
                    <Star key={i} size={15} className="text-slate-200" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>
              </div>

              {/* Author Footer info */}
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4 mt-auto">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border border-slate-200">
                  <User size={16} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs md:text-sm text-slate-900 leading-none">
                    {review.author}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-none">
                    Veículo: <span className="font-semibold text-slate-700">{review.carModel}</span>
                  </p>
                </div>
                <span className="ml-auto text-[10px] text-slate-400 font-mono">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
