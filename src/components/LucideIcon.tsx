import React from "react";
import * as Icons from "lucide-react";

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = "", size = 24 }: LucideIconProps) {
  // Fallback to Settings icon if the icon is not found
  const IconComponent = (Icons as any)[name] || Icons.Settings;
  return <IconComponent className={className} size={size} />;
}
