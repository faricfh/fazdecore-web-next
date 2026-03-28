import { FAQS } from "@/features/main/faq/data";

export default function FAQList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {FAQS.map((faq, index) => (
        <div
          key={faq.question}
          className="rounded-2xl border border-[#e7dccb] bg-[#fffdfa] p-6"
          data-aos="fade-up"
          data-aos-delay={index * 60}
        >
          <div className="mb-3 flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f2ebe1] text-xs font-semibold text-[#c5a46d]">
              {index + 1}
            </span>
            <h2 className="text-base font-semibold leading-snug text-[#4f3d24] md:text-lg">{faq.question}</h2>
          </div>
          <p className="pl-9 text-sm leading-relaxed text-[#776b5d] md:text-base">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}
