import GaleriService from "@features/admin/galeri/api/galeri.service";
import { useQuery } from "@tanstack/react-query";

export default function useFetchGaleri(page: number = 1, perPage: number = 10) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-list-galeri", page],
    queryFn: () =>
      GaleriService.getListGaleri({
        page: page,
        perPage: perPage
      }),
  });

  const listGaleri = data?.data ?? [];
  const totalPages = data?.meta?.last_page ?? 0;
  const currentPage = data?.meta?.current_page ?? 0;

  return { listGaleri, totalPages, currentPage, isLoading, isError, refetch };
}
