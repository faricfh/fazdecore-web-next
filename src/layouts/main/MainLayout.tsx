import Aos from "@/components/common/Aos";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function MainLayout({ children }: { children: React.ReactNode }) {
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
