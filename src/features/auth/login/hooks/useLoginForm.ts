import { useState } from "react";

export function useLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  return {
    showPassword,
    setShowPassword,
    isChecked,
    setIsChecked,
  };
}
