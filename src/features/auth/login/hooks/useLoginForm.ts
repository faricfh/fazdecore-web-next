import { useState } from "react";

export function useLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [errors, setErrors] = useState({ username: "", password: "" });
  const [isRedirecting, setIsRedirecting] = useState(false);

  return {
    showPassword,
    setShowPassword,
    isChecked,
    setIsChecked,
    errors,
    setErrors,
    isRedirecting,
    setIsRedirecting,
  };
}
