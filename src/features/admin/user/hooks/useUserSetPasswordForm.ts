import { useState } from "react";
import { SetPassword } from "../types/set-password";

export default function useUserSetPasswordForm() {
  const [errors, setErrors] = useState<
    Partial<Record<keyof SetPassword, string>>
  >({});
  return { errors, setErrors };
}
