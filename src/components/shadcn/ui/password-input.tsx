"use client";

import * as React from "react";
import { Button } from "./button";
import { cn } from "@/lib/utils";
import { EyeCloseIcon, EyeIcon } from "@/icons";

type PasswordInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  ref?: React.Ref<HTMLInputElement>;
};

function clsx(...inputs: Array<string | undefined | false>) {
  return inputs.filter(Boolean).join(" ");
}

export function PasswordInput({ className, disabled, ref, ...props }: PasswordInputProps) {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className={clsx("relative", className)}>
      <input
        type={showPassword ? "text" : "password"}
        ref={ref}
        disabled={disabled}
        className={cn(
          // match Input.tsx styling
          "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          // reserve space for the toggle button so it doesn't overlap/clipped
          "pe-12",
        )}
        {...props}
      />
      <Button
        type="button"
        size="icon"
        variant="ghost"
        disabled={disabled}
        className="text-muted-foreground absolute end-2 top-1/2 z-10 h-6 w-6 -translate-y-1/2 rounded-md"
        onClick={() => setShowPassword((prev) => !prev)}
      >
        {showPassword ? (
          <EyeIcon className="h-4 w-4" />
        ) : (
          <EyeCloseIcon className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}
