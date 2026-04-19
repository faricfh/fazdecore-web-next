import { z } from "zod";

export const pengaturanSchema = z.object({
  root: z.string().optional(),

  no_whatsapp: z
    .string()
    .min(10, "Nomor WhatsApp minimal 10 karakter")
    .regex(/^\d+$/, "Nomor WhatsApp hanya boleh berisi angka"),

  hero_text: z.string().min(1, "Hero Text wajib diisi").trim(),

  hero_content: z.string().min(1, "Hero Content wajib diisi").trim(),

  deskripsi: z.string().min(1, "Deskripsi wajib diisi").trim(),

  alamat: z.string().min(1, "Alamat wajib diisi").trim(),

  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),

  telepon: z
    .string()
    .min(6, "Nomor telepon minimal 6 karakter"),
    // .regex(/^\d+$/, "Nomor telepon hanya boleh berisi angka"),

  facebook: z
    .string()
    .min(1, "Link Facebook wajib diisi")
    .url("Link Facebook tidak valid"),

  instagram: z
    .string()
    .min(1, "Link Instagram wajib diisi")
    .url("Link Instagram tidak valid"),

  kategori_strip: z.string().optional(),
});
