import PelangganService from "@features/admin/pelanggan/api/pelanggan.service";
import { useQuery } from "@tanstack/react-query";

export default function useFetchPelanggan(page: number = 1) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-list-pelanggan", page],
    queryFn: () =>
      PelangganService.getList({
        page: page,
      }),
  });

  const list = data?.data ?? [];
  const totalPages = data?.meta?.last_page ?? 0;
  const currentPage = data?.meta?.current_page ?? 0;

  return { list, totalPages, currentPage, isLoading, isError, refetch };
}

