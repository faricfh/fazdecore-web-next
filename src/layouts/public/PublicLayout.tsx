import Footer from "./components/Footer";
import Aos from "./components/Aos";
import Navbar from "./components/Navbar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Aos />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
