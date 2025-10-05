import Image from "next/image";
import { TESTIMONIALS } from "@/data/testimonials";

export default function TestimoniSection() {
  return (
    <section className="py-16">
      <div className="container-section">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-semibold mb-2">
            <span className="heading-gradient">Apa Kata</span>{" "}
            <span className="text-white">Mereka?</span>
          </h2>
          <div className="w-24 mx-auto h-[2px] bg-gold/80 my-4 rounded-full"></div>
          <p className="text-gray-300 text-sm lg:text-base max-w-2xl mx-auto">
            Berikut adalah beberapa testimoni dari klien kami yang telah menggunakan layanan dekorasi dari FazDecore.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <div
              key={item.name + index}
              className="glass-panel p-6 rounded-2xl hover:scale-[1.02] transition-transform duration-300 ease-in-out h-full flex flex-col justify-between border border-white/10"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-gold">
                    <Image
                      src={item.photo}
                      alt={item.name}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="56px"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{item.name}</h4>
                    <p className="text-gray-400 text-sm">{item.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{item.comment}</p>
              </div>

              <div
                className="flex gap-1 text-gold mt-2"
                aria-label={"Rating " + item.rating + " dari 5 bintang"}
              >
                {Array(item.rating)
                  .fill(0)
                  .map((_, i) => (
                    <svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.286 3.97c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.176 0l-3.385 2.46c-.784.57-1.838-.197-1.539-1.118l1.286-3.97a1 1 0 00-.364-1.118L2.045 9.397c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.97z" />
                    </svg>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
