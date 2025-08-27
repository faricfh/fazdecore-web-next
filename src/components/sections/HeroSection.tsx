import { Pengaturan } from "@/types/pengaturan";
import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";
import HubungiButton from "../common/HubungiButton";

export default async function HeroSection() {
  const pengaturan: Pengaturan =
    await PengaturanService.getDetailPengaturanAll();

  const words = pengaturan?.hero_text?.split(" ");
  const firstHeroText = words?.shift();
  const remainingHeroText = words?.join(" ");

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 z-10" aria-hidden>
        {/* Lingkaran Animasi dengan Background Image */}
        <div
          className="absolute h-24 w-24 md:h-56 md:w-56 bg-cover bg-center rounded-full top-10 left-10"
          style={{
            backgroundImage: "url('/images/decor1.jpg')",
            animation: "floating 8s ease-in-out infinite",
          }}
        ></div>
        <div
          className="absolute h-20 w-20 md:h-44 md:w-44 bg-cover bg-center rounded-full bottom-20 left-1/4"
          style={{
            backgroundImage: "url('/images/decor2.jpg')",
            animation: "floating 4s ease-in-out infinite",
          }}
        ></div>
        <div
          className="absolute h-14 w-14 md:h-28 md:w-28 bg-cover bg-center rounded-full top-1/4 right-10"
          style={{
            backgroundImage: "url('/images/decor3.jpg')",
            animation: "floating 5s ease-in-out infinite",
          }}
        ></div>
        <div
          className="absolute h-16 w-16 md:h-36 md:w-36 bg-cover bg-center rounded-full top-2/3 left-2/3"
          style={{
            backgroundImage: "url('/images/decor4.jpg')",
            animation: "floating 7s ease-in-out infinite",
          }}
        ></div>
      </div>

      {/* Text and Button */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/20 to-black/40" aria-hidden></div>
      <div className="relative z-20 text-center px-6 lg:px-12 py-14 lg:py-0 max-w-5xl mx-auto">
        <h1
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight"
          data-aos="fade-up"
        >
          <span className="heading-gradient">{firstHeroText}</span>{" "}
          <span className="text-white">{remainingHeroText}</span>
        </h1>
        <p
          className="text-sm sm:text-base md:text-lg lg:text-xl text-light-gray max-w-3xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {pengaturan?.hero_content}
        </p>
        <div className="mt-10" data-aos="fade-up" data-aos-delay="400">
          <HubungiButton className="px-6 py-3 text-sm sm:text-base font-semibold tracking-wider text-white bg-gold rounded-full shadow-[var(--shadow-elevated)] hover:bg-gold/80 transition-all duration-300 cursor-pointer" />
        </div>
      </div>

      {/* Decorative Elements */}
      <div
        className="absolute inset-x-0 bottom-10 z-20 flex justify-center space-x-3 sm:space-x-6"
        data-aos="fade-up"
        data-aos-delay="600"
      >
        <span className="block w-8 h-1 sm:w-12 bg-gold rounded-lg"></span>
        <span className="block w-5 h-1 sm:w-8 bg-gold rounded-lg"></span>
        <span className="block w-10 h-1 sm:w-16 bg-gold rounded-lg"></span>
      </div>
    </div>
  );
}
