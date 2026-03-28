"use client";

import { Input } from "@/components/ui/Input";
import { useFormField } from "@/components/ui/Form";
import { EyeIcon, EyeOffIcon } from "lucide-react";

type PasswordInputProps = React.ComponentProps<"input"> & {
  showPassword: boolean;
  onToggle: () => void;
};

export function PasswordInput({ showPassword, onToggle, ...props }: PasswordInputProps) {
  const { error } = useFormField();
  return (
    <div className="relative">
      <Input
        type={showPassword ? "text" : "password"}
        aria-invalid={!!error}
        className="pr-10"
        {...props}
      />
      <button
        type="button"
        onClick={onToggle}
        className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
        tabIndex={-1}
      >
        {showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
      </button>
    </div>
  );
}
