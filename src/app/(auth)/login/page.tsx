import SignInForm from "@/features/auth/login/components/SignInForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
};

export default function Login() {
  return <SignInForm/>;
}
