import { LoginForm } from "@/features/auth/login/components/LoginForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Login() {
  return <LoginForm />;
}
