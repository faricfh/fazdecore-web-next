import UserService from "@features/admin/user/api/user.service";
import { useQuery } from "@tanstack/react-query";

export default function useFetchUser(page: number = 1) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-list-user", page],
    queryFn: () =>
      UserService.getListUser({
        page: page,
      }),
  });

  const listUser = data?.data ?? [];
  const totalPages = data?.meta?.last_page ?? 0;
  const currentPage = data?.meta?.current_page ?? 0;

  return { listUser, totalPages, currentPage, isLoading, isError, refetch };
}
