import { LayananItem, ProseItem } from "../types";

export const layananList: LayananItem[] = [
  { id: '1', name: 'Dekorasi Pernikahan', description: 'Akad nikah, lamaran, dan resepsi dengan sentuhan elegan khas Bandung.',         icon: '💐' },
  { id: '2', name: 'Ulang Tahun & Keluarga', description: 'Khitanan, aqiqah, ulang tahun, dan syukuran dengan konsep yang hangat.', icon: '🎂' },
  { id: '3', name: 'Event Perusahaan',    description: 'Photobooth, backdrop brand activation, dan corporate gathering.',              icon: '🏢' },
  { id: '4', name: 'Dekorasi Ruang',      description: 'Styling dekorasi rumah, kantor, kafe, dan toko di area Bandung Raya.',        icon: '🏠' },
]

export const prosesList: ProseItem[] = [
  { step: '01', name: 'Konsultasi',    description: 'Diskusi kebutuhan, tema, dan anggaran acara bersama tim kami.' },
  { step: '02', name: 'Penawaran',     description: 'Kami menyiapkan proposal dan estimasi harga yang transparan.' },
  { step: '03', name: 'Eksekusi',      description: 'Tim profesional memasang dekorasi tepat waktu sesuai rencana.' },
  { step: '04', name: 'Pembongkaran', description: 'Setelah acara selesai, tim kami kembali untuk membongkar dan mengambil dekorasi.' },
]