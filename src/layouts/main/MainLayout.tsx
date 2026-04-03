import Header from "./components/Header";
import Footer from "./components/Footer";
import Aos from "./components/Aos";
import FloatingWhatsAppButton from "./components/FloatingWhatsAppButton";
import Navbar from "./components/Navbar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Aos />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
