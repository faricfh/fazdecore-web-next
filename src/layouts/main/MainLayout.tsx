import Header from "./components/Header";
import Footer from "./components/Footer";
import Aos from "./components/Aos";
import FloatingWhatsAppButton from "./components/FloatingWhatsAppButton";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="main-surface flex min-h-screen flex-col">
      <Aos />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
