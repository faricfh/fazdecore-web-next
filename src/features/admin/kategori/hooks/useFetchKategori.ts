import KategoriService from "@features/admin/kategori/api/kategori.service";
import { useQuery } from "@tanstack/react-query";

export default function useFetchKategori(page: number = 1) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-list-kategori", page],
    queryFn: () =>
      KategoriService.getListKategori({
        page: page,
      }),
  });

  const listKategori = data?.data ?? [];
  const totalPages = data?.meta?.last_page ?? 0;
  const currentPage = data?.meta?.current_page ?? 0;

  return { listKategori, totalPages, currentPage, isLoading, isError, refetch };
}
