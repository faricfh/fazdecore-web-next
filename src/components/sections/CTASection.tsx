import HubungiButton from "@/components/common/HubungiButton";

export default function CTASection() {
  return (
    <section className="py-16 px-6 sm:px-12 lg:px-20 rounded-xlmt-12">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
          Siap Wujudkan Dekorasi Impian Anda?
        </h2>
        <p className="text-gray-300 text-base sm:text-lg mb-8">
          Konsultasikan kebutuhan acara Anda bersama tim ahli kami. Kami siap membantu menjadikan momen Anda lebih istimewa.
        </p>
        <HubungiButton className="px-6 py-3 text-sm sm:text-base font-semibold tracking-wider text-white bg-gold rounded-full shadow-lg hover:bg-gold/80 transition-all duration-300 cursor-pointer" />
      </div>
    </section>
  );
}
