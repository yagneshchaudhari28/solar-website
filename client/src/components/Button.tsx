import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-300 hover-elevate active-elevate-2 focus:outline-none focus:ring-2 focus:ring-primary/20";
    
    const variants = {
      primary: "bg-primary text-primary-foreground border border-primary-border",
      secondary: "bg-chart-2 text-white border border-chart-2",
      outline: "border-2 border-primary text-primary bg-background hover:bg-primary hover:text-primary-foreground"
    };
    
    const sizes = {
      sm: "px-4 py-2 text-sm min-h-8",
      md: "px-6 py-3 text-base min-h-10",
      lg: "px-8 py-4 text-lg min-h-12"
    };
    
    return (
      <button
        className={cn(baseClasses, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;