"use client";

import { useId, useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ServerTableQueryKeys } from "./types";
import { Label } from "@/components/ui/Label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

type Props = {
  page: number;
  perPage: number;
  total: number;
  perPageOptions?: number[];
  queryKeys?: ServerTableQueryKeys;
};

export default function DataTablePagination({
  page,
  perPage,
  total,
  perPageOptions = [10, 20, 30, 40, 50],
  queryKeys,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [ , startTransition ] = useTransition();
  const id = useId();

  const qk = useMemo(
    () => ({
      page: queryKeys?.page ?? "page",
      perPage: queryKeys?.perPage ?? "perPage",
    }),
    [queryKeys]
  );

  const totalPages = Math.max(1, Math.ceil((total ?? 0) / Math.max(1, perPage)));

  const createQueryString = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    Object.entries(updates).forEach(([k, v]) => {
      if (v === null || v === "") params.delete(k);
      else params.set(k, v);
    });
    return params.toString();
  };

  const goTo = (updates: Record<string, string | null>) => {
    startTransition(() => {
      const qs = createQueryString(updates);
      router.push(`${pathname}${qs ? `?${qs}` : ""}`);
    });
  };

  const onChangePerPage = (value: string) => {
    goTo({ [qk.perPage]: value, [qk.page]: "1" });
  };

  const onChangePage = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages) return;
    goTo({ [qk.page]: String(nextPage) });
  };

  return (
    <div className="flex items-center justify-between gap-8 mt-4">
      <div className="flex items-center gap-3">
        <Label htmlFor={id} className="max-sm:sr-only">Jumlah data per halaman</Label>
        <Select
          value={String(perPage)}
          onValueChange={(value) => onChangePerPage(value)}
        >
          <SelectTrigger id={id} className="w-fit whitespace-nowrap">
            <SelectValue placeholder="Select number of results" />
          </SelectTrigger>
          <SelectContent className="[&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2">
            {perPageOptions.map((opt) => (
              <SelectItem key={opt} value={String(opt)}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="text-muted-foreground flex grow justify-end text-sm whitespace-nowrap" aria-live="polite">
        <span className="text-foreground">
          {(total === 0) ? 0 : (perPage * (page - 1) + 1)}-
          {Math.min(perPage * page, total)}
        </span>
        <span className="mx-1">of</span>
        <span className="text-foreground">{total}</span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="outline"
          className="disabled:pointer-events-none disabled:opacity-50"
          onClick={() => onChangePage(1)}
          disabled={page <= 1}
          aria-label="Halaman pertama"
        >
          <ChevronFirstIcon size={16} aria-hidden="true" />
        </Button>
        <Button
          size="icon"
          variant="outline"
          className="disabled:pointer-events-none disabled:opacity-50"
          onClick={() => onChangePage(page - 1)}
          disabled={page <= 1}
          aria-label="Sebelumnya"
        >
          <ChevronLeftIcon size={16} aria-hidden="true" />
        </Button>
        <Button
          size="icon"
          variant="outline"
          className="disabled:pointer-events-none disabled:opacity-50"
          onClick={() => onChangePage(page + 1)}
          disabled={page >= totalPages}
          aria-label="Berikutnya"
        >
          <ChevronRightIcon size={16} aria-hidden="true" />
        </Button>
        <Button
          size="icon"
          variant="outline"
          className="disabled:pointer-events-none disabled:opacity-50"
          onClick={() => onChangePage(totalPages)}
          disabled={page >= totalPages}
          aria-label="Halaman terakhir"
        >
          <ChevronLastIcon size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

