import Header from "./components/Header";
import Footer from "./components/Footer";
import Aos from "./components/Aos";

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
