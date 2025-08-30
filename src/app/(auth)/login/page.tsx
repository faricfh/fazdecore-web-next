import SignInForm from "@/features/auth/login/components/SignInForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
};

export default function Login() {
  return (
    <div className="mx-auto flex w-full flex-col justify-center space-y-2 sm:w-[350px]">
      <div className="flex flex-col space-y-2 text-start">
        <h1 className="text-2xl font-semibold tracking-tight">Masuk</h1>
        <p className="text-muted-foreground text-sm">
          Masukkan username dan kata sandi Anda untuk melanjutkan
        </p>
      </div>
      <SignInForm />
      <p className="text-muted-foreground px-2 text-center text-sm">
        Dengan mengklik masuk, Anda menyetujui
        <a href="/terms" className="hover:text-primary underline underline-offset-4"> Syarat Layanan </a>
        dan
        <a href="/privacy" className="hover:text-primary underline underline-offset-4"> Kebijakan Privasi</a>.
      </p>
    </div>
  );
}
