import React from "react";
import { cn } from "../../lib/utils";

interface AuroraBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  showRadialGradient?: boolean;
}

export default function AuroraBackground({
  className,
  children,
  showRadialGradient = true,
}: AuroraBackgroundProps) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden z-0", className)}>
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={cn(
            "absolute -left-1/4 -top-1/4 w-[120%] h-[120%]",
            "[background-image:radial-gradient(ellipse_at_20%_20%,rgba(249,115,22,0.12)_0%,transparent_50%),radial-gradient(ellipse_at_80%_80%,rgba(59,130,246,0.08)_0%,transparent_50%)]"
          )}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse_at_50%_0%, rgba(249,115,22,0.08) 0%, transparent 60%), radial-gradient(ellipse_at_100%_50%, rgba(59,130,246,0.06) 0%, transparent 50%)",
          }}
        />
        <div className="absolute top-0 -left-4 w-96 h-96 bg-orange-500/5 rounded-full blur-[120px] animate-float" />
        <div className="absolute top-1/3 -right-4 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-orange-500/4 rounded-full blur-[100px] animate-float" style={{ animationDelay: "4s" }} />
        <div className="absolute top-2/3 left-1/4 w-64 h-64 bg-blue-500/4 rounded-full blur-[100px] animate-float" style={{ animationDelay: "6s" }} />
      </div>
      {showRadialGradient && (
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] pointer-events-none" />
      )}
    </div>
  );
}
