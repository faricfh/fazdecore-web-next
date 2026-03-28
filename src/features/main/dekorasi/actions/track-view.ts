"use server";

import ProdukService from "@features/admin/produk/api/produk.service";

export async function trackView(id: number): Promise<void> {
  await ProdukService.updateJumlahLihat(id);
}
