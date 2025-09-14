"use client";

import { Input } from "@/components/ui/Input";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

type Props = {
  queryKeys: { page: string; search: string };
  placeholder?: string;
};

export default function PermintaanTableSearch({ queryKeys, placeholder }: Props) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const onSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) params.set(queryKeys.search, term);
    else params.delete(queryKeys.search);
    params.delete(queryKeys.page);
    router.push(`${pathname}?${params.toString()}`);
  }, 400);

  return (
    <div className="w-full max-w-sm">
      <Input
        defaultValue={searchParams.get(queryKeys.search) ?? ""}
        placeholder={placeholder ?? "Cari..."}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

