import ProdukService from "@/services/ProdukService";
import { useQuery } from "@tanstack/react-query";

export default function useFetchProduk() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-list-produk"],
    queryFn: () => ProdukService.getListProduk({}),
  });

  const listProduk = data?.data ?? [];
  const totalItems = data?.meta?.total ?? 0;

  return { listProduk, totalItems, isLoading, isError, refetch }
}