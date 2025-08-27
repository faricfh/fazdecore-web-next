import ProdukService from "@features/admin/produk/api/produk.service";
import { useQuery } from "@tanstack/react-query";

export default function useFetchProduk(page: number = 1) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-list-produk", page],
    queryFn: () =>
      ProdukService.getListProduk({
        page,
      }),
  });

  const listProduk = data?.data ?? [];
  const totalPages = data?.meta?.last_page ?? 0;
  const currentPage = data?.meta?.current_page ?? 0;

  return { listProduk, totalPages, currentPage, isLoading, isError, refetch };
}
