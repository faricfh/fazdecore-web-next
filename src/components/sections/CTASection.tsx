import HubungiButton from "@/components/common/HubungiButton";

export default function CTASection() {
  return (
    <section className="py-16">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center glass-panel rounded-2xl p-8 border border-white/10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
          Siap Wujudkan Dekorasi Impian Anda?
          </h2>
          <p className="text-gray-300 text-base sm:text-lg mb-8">
          Konsultasikan kebutuhan acara Anda bersama tim ahli kami. Kami siap membantu menjadikan momen Anda lebih istimewa.
          </p>
          <HubungiButton className="px-6 py-3 text-sm sm:text-base font-semibold tracking-wider text-white bg-gold rounded-full shadow-[var(--shadow-elevated)] hover:bg-gold/80 transition-all duration-300 cursor-pointer" />
        </div>
      </div>
    </section>
  );
}
