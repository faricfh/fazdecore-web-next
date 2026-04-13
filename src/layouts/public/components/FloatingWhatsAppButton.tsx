import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";
import WhatsAppIcon from "@/shared/icons/WhatsAppIcon";

export default async function FloatingWhatsAppButton() {
  const pengaturan = await PengaturanService.getDetailPengaturanAll();
  const href = `https://wa.me/${pengaturan?.no_whatsapp || ""}?text=Halo%20Fazdecore%2C%20saya%20tertarik%20dengan%20dekorasi%20yang%20Anda%20tawarkan.%20Mohon%20informasi%20lebih%20lanjut.`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi Fazdecore lewat WhatsApp"
      className="fixed bottom-24 right-5 z-[70] inline-flex items-center gap-2 rounded-full border border-[#e7d7bc] bg-white px-4 py-3 text-sm font-semibold text-[#4f3b24] shadow-[0_16px_30px_-20px_rgb(80_56_26_/_0.9)] transition hover:-translate-y-0.5 hover:text-[#2f2416] sm:bottom-5"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#dfd3bf] bg-white text-[#715838]">
        <WhatsAppIcon width={18} height={18} />
      </span>
      WhatsApp
    </a>
  );
}
