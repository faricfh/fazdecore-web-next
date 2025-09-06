"use client";

import { useId, useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SimpleColumn, ServerTableQueryKeys } from "./types";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  ChevronFirstIcon,
  ChevronLastIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";

type Props<T> = {
  data: T[];
  columns: SimpleColumn<T>[];
  page: number;
  perPage: number;
  total: number; // total items
  perPageOptions?: number[];
  queryKeys?: ServerTableQueryKeys;
  searchable?: boolean;
  searchPlaceholder?: string;
};

export default function DataTableServer<T extends object>({
  data,
  columns,
  page,
  perPage,
  total,
  perPageOptions = [10, 20, 30, 40, 50],
  queryKeys,
  searchable = true,
  searchPlaceholder = "Cari...",
}: Props<T>) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const id = useId();

  const qk = useMemo(
    () => ({
      page: queryKeys?.page ?? "page",
      perPage: queryKeys?.perPage ?? "perPage",
      search: queryKeys?.search ?? "q",
      sort: queryKeys?.sort ?? "sort",
      order: queryKeys?.order ?? "order",
    }),
    [queryKeys]
  );

  const totalPages = Math.max(1, Math.ceil((total ?? 0) / Math.max(1, perPage)));

  const currentSearch = searchParams.get(qk.search) ?? "";
  const [search, setSearch] = useState(currentSearch);

  const createQueryString = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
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

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goTo({ [qk.search]: search, [qk.page]: "1" });
  };

  const onChangePerPage = (value: string) => {
    goTo({ [qk.perPage]: value, [qk.page]: "1" });
  };

  const onChangePage = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages) return;
    goTo({ [qk.page]: String(nextPage) });
  };

  const toggleSort = (col: SimpleColumn<T>) => {
    if (!col.sortable) return;
    const currentSort = searchParams.get(qk.sort) ?? "";
    const currentOrder = (searchParams.get(qk.order) ?? "asc").toLowerCase();
    const sortKey = col.sortKey || String(col.key);

    let nextOrder: "asc" | "desc" = "asc";
    if (currentSort === sortKey) {
      nextOrder = currentOrder === "asc" ? "desc" : "asc";
    }

    goTo({ [qk.sort]: sortKey, [qk.order]: nextOrder, [qk.page]: "1" });
  };

  const getHeaderSortState = (col: SimpleColumn<T>) => {
    if (!col.sortable) return undefined;
    const currentSort = searchParams.get(qk.sort);
    const currentOrder = searchParams.get(qk.order);
    const sortKey = col.sortKey || String(col.key);
    if (currentSort !== sortKey) return undefined;
    return currentOrder === "desc" ? "desc" : "asc";
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-2 py-2">
        {searchable ? (
          <form onSubmit={onSearchSubmit} className="flex items-center gap-2">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
            />
            <Button type="submit" disabled={isPending}>Cari</Button>
          </form>
        ) : <div />}
      </div>

      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns.map((col, idx) => {
                const sortState = getHeaderSortState(col);
                return (
                  <TableHead
                    key={idx}
                    className={(col.className ? col.className + " " : "") + "h-11" + (col.sortable ? " cursor-pointer select-none" : "")}
                    onClick={() => toggleSort(col)}
                    onKeyDown={(e) => {
                      if (!col.sortable) return;
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleSort(col);
                      }
                    }}
                    tabIndex={col.sortable ? 0 : -1}
                  >
                    {col.sortable ? (
                      <div className="flex h-full items-center justify-between gap-2">
                        {col.header}
                        {sortState === "asc" ? (
                          <ChevronUpIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />
                        ) : sortState === "desc" ? (
                          <ChevronDownIcon className="shrink-0 opacity-60" size={16} aria-hidden="true" />
                        ) : null}
                      </div>
                    ) : (
                      col.header
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-20 text-center text-sm text-muted-foreground">
                  Tidak ada data.
                </TableCell>
              </TableRow>
            ) : (
              data.map((row, rIdx) => (
                <TableRow key={rIdx}>
                  {columns.map((col, cIdx) => (
                    <TableCell key={`${rIdx}-${cIdx}`} className={col.className}>
                      {col.render ? col.render(row) : String(row[col.key as keyof T] ?? "-")}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <Label htmlFor={id} className="max-sm:sr-only">Rows per page</Label>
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
    </div>
  );
}
