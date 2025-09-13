import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";
import { useQuery } from "@tanstack/react-query";

export default function useFetchPengaturan() {
  const {
    data: pengaturan,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["admin-view-all-pengaturan"],
    queryFn: () => PengaturanService.getDetailPengaturanAll(),
  });

  return { pengaturan, isLoading, isError, refetch };
}
