import React from "react";
import { cn } from "../../lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoCard = ({
  className,
  icon,
  title,
  description,
  badge,
  onClick,
}: {
  className?: string;
  icon?: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  onClick?: () => void;
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden",
        className
      )}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-[100px] transition-all duration-500 group-hover:bg-orange-500/10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/5 rounded-tr-[80px] transition-all duration-500 group-hover:bg-blue-500/10 pointer-events-none" />

      <div className="relative z-10">
        {icon && (
          <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center mb-5 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
            {icon}
          </div>
        )}
        <h3 className="font-display font-bold text-lg text-slate-900 mb-2 group-hover:text-orange-500 transition-all duration-300">
          {title}
        </h3>
        <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-6">
          {description}
        </p>
      </div>

      {badge && (
        <div className="relative z-10 flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
          <span className="text-[11px] text-slate-400 font-mono">{badge}</span>
        </div>
      )}
    </div>
  );
};
