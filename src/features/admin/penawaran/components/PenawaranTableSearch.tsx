"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ServerTableQueryKeys } from "@/components/data-table/types";

type Props = {
  queryKeys?: ServerTableQueryKeys;
  placeholder?: string;
  className?: string;
};

export default function PenawaranTableSearch({ queryKeys, placeholder = "Cari...", className }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const qk = useMemo(
    () => ({
      page: queryKeys?.page ?? "page",
      search: queryKeys?.search ?? "q",
    }),
    [queryKeys]
  );

  const [search, setSearch] = useState<string>(searchParams?.get(qk.search) ?? "");

  const createQueryString = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    Object.entries(updates).forEach(([k, v]) => {
      if (v === null || v === "") params.delete(k);
      else params.set(k, v);
    });
    return params.toString();
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(() => {
      const qs = createQueryString({ [qk.search]: search, [qk.page]: "1" });
      router.push(`${pathname}${qs ? `?${qs}` : ""}`);
    });
  };

  return (
    <form onSubmit={onSubmit} className={"flex items-center gap-2 " + (className ?? "") }>
      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
        className="w-[150px] lg:w-[250px]"
      />
      <Button type="submit" disabled={isPending} className="cursor-pointer">Cari</Button>
    </form>
  );
}

