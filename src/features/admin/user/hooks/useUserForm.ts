import { useState } from "react";
import { User } from "@/types/user";

export default function useUserForm() {
  const [errors, setErrors] = useState<Partial<Record<keyof User, string>>>({});
  return { errors, setErrors };
}
