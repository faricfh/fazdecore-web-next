import Aos from "@/components/common/Aos";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <canvas id="bg"></canvas>
      <div className="flex flex-col min-h-screen">
        <Aos />
        <Header />
        {children}
        <Footer />
      </div>
    </>
  );
}
