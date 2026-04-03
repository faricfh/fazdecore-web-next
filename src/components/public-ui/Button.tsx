import { type ButtonHTMLAttributes, forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type ButtonVariant = "dark" | "gold" | "outline" | "nav";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  asChild?: boolean;
}

const variantClass: Record<ButtonVariant, string> = {
  dark: "fd-btn fd-btn--dark",
  gold: "fd-btn fd-btn--gold",
  outline: "fd-btn fd-btn--outline",
  nav: "fd-btn fd-btn--nav",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "dark", fullWidth, className, children, asChild = false, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(variantClass[variant], fullWidth && "w-full", className)}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button };