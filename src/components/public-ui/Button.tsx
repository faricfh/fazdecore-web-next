import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "dark" | "gold" | "outline" | "nav";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

const variantClass: Record<ButtonVariant, string> = {
  dark: "fd-btn fd-btn--dark",
  gold: "fd-btn fd-btn--gold",
  outline: "fd-btn fd-btn--outline",
  nav: "fd-btn fd-btn--nav",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "dark", fullWidth, className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(variantClass[variant], fullWidth && "w-full", className)}
      {...props}
    >
      {children}
    </button>
  ),
);

Button.displayName = "Button";

export { Button };
