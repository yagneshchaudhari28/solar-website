import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "bg-card rounded-xl border border-card-border p-6 shadow-lg",
        hover && "hover-elevate transition-all duration-300 cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}