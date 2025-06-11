import { httpClient } from "@/lib/httpClient";
import { Pengaturan } from "@/types/pengaturan";

export default class PengaturanService {
  // static token: string = getCookie("token") || ""

  static async getDetailPengaturanAll(): Promise<Pengaturan> {
    const url = `${process.env.baseUrl}/api/pengaturan/view-all`;
    const { data } = await httpClient<Pengaturan>(url);
    return data;
  }

  /*
  static async updateAll(body: FormData) {
    console.log("PengaturanService.updateAll()")

    let url = `${process.env.baseUrlApi}/pengaturan/update-all`

    const response = await fetch(url, {
      method: "POST",
      body: body,
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    })
    const data = await response.json()

    if (response.status !== 200) {
      throw {
        code: response.status,
        ...data,
      }
    }

    return data
  }
  */
}
