import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils";

interface Testimonial {
  id: string;
  author: string;
  carModel: string;
  rating: number;
  text: string;
  date: string;
}

interface AnimatedTestimonialsProps {
  testimonials: Testimonial[];
  autoplayInterval?: number;
}

export default function AnimatedTestimonials({
  testimonials,
  autoplayInterval = 5000,
}: AnimatedTestimonialsProps) {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    const timer = setInterval(next, autoplayInterval);
    return () => clearInterval(timer);
  }, [next, autoplayInterval]);

  if (!testimonials.length) {
    return (
      <div className="text-center py-12 text-slate-500 text-sm">
        Nenhum depoimento disponível ainda.
      </div>
    );
  }

  const t = testimonials[current];

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="relative overflow-hidden bg-white border border-slate-200/80 rounded-[2rem] shadow-sm p-8 md:p-12">
        <div className="absolute top-0 right-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-500 to-blue-500" />
        <Quote className="absolute top-6 right-8 text-slate-100" size={64} strokeWidth={1} />

        <div className="flex items-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className={cn(
                i < t.rating ? "text-amber-500" : "text-slate-200"
              )}
              fill={i < t.rating ? "currentColor" : "none"}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-slate-700 text-sm md:text-base leading-relaxed italic mb-8">
              &ldquo;{t.text}&rdquo;
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border border-slate-200 text-sm">
            {t.author.charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-slate-900 leading-none">
              {t.author}
            </h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-none">
              {t.carModel}
            </p>
          </div>
          <span className="ml-auto text-[10px] text-slate-400 font-mono">
            {t.date}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 mt-6">
        <button
          onClick={prev}
          className="p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-orange-500 transition shadow-sm"
          aria-label="Anterior"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex items-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                idx === current
                  ? "bg-orange-500 w-6"
                  : "bg-slate-300 hover:bg-slate-400"
              )}
              aria-label={`Depoimento ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-orange-500 transition shadow-sm"
          aria-label="Próximo"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
