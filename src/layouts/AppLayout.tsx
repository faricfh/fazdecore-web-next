import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function AppLayout({children}: {children: React.ReactNode}) {
  return (
    <section>
       <div className="bg-dark-gray flex flex-col min-h-screen">
        <Header />
        {children}
        <Footer />
        {/* <MainProgressBar/> */}
      </div>
    </section>
  );
}