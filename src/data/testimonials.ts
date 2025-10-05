export interface Testimonial {
  name: string;
  role: string;
  comment: string;
  photo: string;
  rating: number;
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Anisa Rahma",
    role: "Event Organizer",
    comment:
      "FazDecore benar-benar mengubah suasana acara saya! Dekorasinya elegan dan sesuai dengan tema yang saya inginkan.",
    photo: "/images/testimoni1.jpg",
    rating: 5,
    date: "2024-03-12",
  },
  {
    name: "Rizky Pratama",
    role: "Wedding Planner",
    comment:
      "Timnya sangat profesional dan hasilnya luar biasa. Klien saya sangat puas dengan dekorasinya.",
    photo: "/images/testimoni2.jpg",
    rating: 5,
    date: "2024-05-28",
  },
  {
    name: "Sari Putri",
    role: "Influencer",
    comment:
      "Estetikanya luar biasa, sangat instagramable! Saya pasti akan menggunakan jasa FazDecore lagi.",
    photo: "/images/testimoni3.jpg",
    rating: 5,
    date: "2024-07-04",
  },
];
