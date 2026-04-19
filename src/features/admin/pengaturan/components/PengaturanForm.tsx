"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { pengaturanSchema } from "../../galeri/validations/pengaturanSchema";
import { Pengaturan } from "@/types/pengaturan";
import { useSavePengaturan } from "../hooks/useSavePengaturan";

type PengaturanFormValues = {
  root?: string;
  no_whatsapp: string;
  hero_text: string;
  hero_content: string;
  deskripsi: string;
  alamat: string;
  email: string;
  telepon: string;
  facebook: string;
  instagram: string;
  kategori_strip: string;
};

interface PengaturanProps {
  pengaturan?: Pengaturan;
}

export default function PengaturanForm({ pengaturan }: PengaturanProps) {
  const form = useForm<PengaturanFormValues>({
    defaultValues: {
      root: "",
      no_whatsapp: pengaturan?.no_whatsapp ?? "",
      hero_text: pengaturan?.hero_text ?? "",
      hero_content: pengaturan?.hero_content ?? "",
      deskripsi: pengaturan?.deskripsi ?? "",
      alamat: pengaturan?.alamat ?? "",
      email: pengaturan?.email ?? "",
      telepon: pengaturan?.telepon ?? "",
      facebook: pengaturan?.facebook ?? "",
      instagram: pengaturan?.instagram ?? "",
      kategori_strip: pengaturan?.kategori_strip ?? "",
    },
    resolver: zodResolver(pengaturanSchema),
    mode: "onSubmit",
  });

  const { mutateAsync, isPending } = useSavePengaturan(form);

  const onSubmit = async (values: PengaturanFormValues) => {
    const formData = new FormData();
    formData.append("no_whatsapp", values.no_whatsapp ?? "");
    formData.append("hero_text", values.hero_text ?? "");
    formData.append("hero_content", values.hero_content ?? "");
    formData.append("deskripsi", values.deskripsi ?? "");
    formData.append("alamat", values.alamat ?? "");
    formData.append("email", values.email ?? "");
    formData.append("telepon", values.telepon ?? "");
    formData.append("facebook", values.facebook ?? "");
    formData.append("instagram", values.instagram ?? "");
    formData.append("kategori_strip", values.kategori_strip ?? "");

    try {
      await mutateAsync(formData);
    } catch {}
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {form.formState.errors.root ? (
          <FormField
            control={form.control}
            name="root"
            render={() => (
              <FormItem>
                <FormMessage />
              </FormItem>
            )}
          />
        ) : null}

        <Card>
          <CardHeader className="border-b">
            <CardTitle>Bagian Umum</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="no_whatsapp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>No WhatsApp</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Masukkan nomor WhatsApp" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <CardTitle>Bagian Hero</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="hero_text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hero Text</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Masukkan teks hero" />
                    </FormControl>
                    <p className="text-sm text-muted-foreground">Untuk teks highlight warna emas, bungkus dengan <span className="font-semibold">*teks*</span></p>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="hero_content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hero Konten</FormLabel>
                    <FormControl>
                      <Textarea {...field} placeholder="Masukkan konten hero" rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <CardTitle>Bagian Strip</CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="kategori_strip"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kategori Strip</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Contoh: Akad Nikah; Lamaran; Resepsi Pernikahan" />
                  </FormControl>
                  <p className="text-sm text-muted-foreground">Pisahkan setiap kategori dengan titik koma <span className="font-semibold">;</span></p>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <CardTitle>Bagian Footer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="deskripsi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deskripsi</FormLabel>
                    <FormControl>
                      <Textarea {...field} placeholder="Masukkan deskripsi" rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="alamat"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Alamat</FormLabel>
                    <FormControl>
                      <Textarea {...field} placeholder="Masukkan alamat" rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} placeholder="Masukkan email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="telepon"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telepon</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Masukkan nomor telepon" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="facebook"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Facebook</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Link Facebook" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="instagram"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Instagram</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Link Instagram" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="sm" disabled={isPending} className="w-full sm:w-36">
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
