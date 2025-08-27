import Image from "next/image";

export default function TestimoniSection() {
  const testimoniList = [
    {
      nama: "Anisa Rahma",
      pekerjaan: "Event Organizer",
      komentar:
        "FazDecore benar-benar mengubah suasana acara saya! Dekorasinya elegan dan sesuai dengan tema yang saya inginkan.",
      foto: "/images/testimoni1.jpg",
    },
    {
      nama: "Rizky Pratama",
      pekerjaan: "Wedding Planner",
      komentar:
        "Timnya sangat profesional dan hasilnya luar biasa. Klien saya sangat puas dengan dekorasinya.",
      foto: "/images/testimoni2.jpg",
    },
    {
      nama: "Sari Putri",
      pekerjaan: "Influencer",
      komentar:
        "Estetikanya luar biasa, sangat instagramable! Saya pasti akan menggunakan jasa FazDecore lagi.",
      foto: "/images/testimoni3.jpg",
    },
  ];

  return (
    <div className="py-16">
      <div className="container-section">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-semibold mb-2">
            <span className="heading-gradient">Apa Kata</span>{" "}
            <span className="text-white">Mereka?</span>
          </h2>
          <div className="w-24 mx-auto h-[2px] bg-gold/80 my-4 rounded-full"></div>
          <p className="text-gray-300 text-sm lg:text-base max-w-2xl mx-auto">
          Berikut adalah beberapa testimoni dari klien kami yang telah
          menggunakan layanan dekorasi dari FazDecore.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimoniList.map((item, index) => (
            <div
              key={index}
              className="glass-panel p-6 rounded-2xl hover:scale-[1.02] transition-transform duration-300 ease-in-out h-full flex flex-col justify-between border border-white/10"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-gold">
                    <Image
                      src={item.foto}
                      alt={item.nama}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="56px"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{item.nama}</h4>
                    <p className="text-gray-400 text-sm">{item.pekerjaan}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {item.komentar}
                </p>
              </div>

              {/* Rating Bintang */}
              <div className="flex gap-1 text-gold mt-2">
                {Array(5)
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
    </div>
  );
}
