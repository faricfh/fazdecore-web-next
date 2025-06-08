import Aos from "@/components/common/Aos";
import ProgressBar from "@/components/common/ProgressBar";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-dark-gray flex flex-col min-h-screen">
      <Aos />
      <Header />
      {children}
      <Footer />
      <ProgressBar />
    </div>
  );
}
