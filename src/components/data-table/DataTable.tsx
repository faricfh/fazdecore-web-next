"use client";

import { useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SimpleColumn, ServerTableQueryKeys } from "./types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { ChevronsUpDownIcon, ArrowUpIcon, ArrowDownIcon, RotateCcwIcon } from "lucide-react";

type Props<T> = {
  data: T[];
  columns: SimpleColumn<T>[];
  queryKeys?: ServerTableQueryKeys;
};

export default function DataTable<T extends object>({ data, columns, queryKeys }: Props<T>) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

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

  const setSort = (
    col: SimpleColumn<T>,
    mode: "asc" | "desc" | "default"
  ) => {
    if (!col.sortable) return;
    const sortKey = col.sortKey || String(col.key);
    if (mode === "default") {
      goTo({ [qk.sort]: null, [qk.order]: null, [qk.page]: "1" });
    } else if (mode === "asc") {
      goTo({ [qk.sort]: sortKey, [qk.order]: null, [qk.page]: "1" });
    } else {
      goTo({ [qk.sort]: `-${sortKey}`, [qk.order]: null, [qk.page]: "1" });
    }
  };

  return (
    <div className="rounded-md border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {columns.map((col, idx) => {
              const currentSort = searchParams?.get(qk.sort) ?? "";
              const sortKey = col.sortKey || String(col.key);
              const isAsc = currentSort === sortKey;
              const isDesc = currentSort === `-${sortKey}`;

              return (
                <TableHead
                  key={idx}
                  className={(col.className ? col.className + " " : "") + "select-none"}
                >
                  {col.sortable ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          type="button"
                          className="-ml-2 px-2 h-8 text-xs inline-flex items-center gap-2 text-left justify-start rounded-md cursor-pointer transition-colors hover:bg-accent data-[state=open]:bg-accent hover:text-accent-foreground data-[state=open]:text-accent-foreground"
                          aria-haspopup="menu"
                          aria-expanded={false}
                        >
                          <span className="truncate">{col.header}</span>
                          {isAsc ? (
                            <ArrowUpIcon className="shrink-0 self-center opacity-80" size={14} aria-hidden="true" />
                          ) : isDesc ? (
                            <ArrowDownIcon className="shrink-0 self-center opacity-80" size={14} aria-hidden="true" />
                          ) : (
                            <ChevronsUpDownIcon className="shrink-0 self-center opacity-60" size={14} aria-hidden="true" />
                          )}
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="min-w-36">
                        <DropdownMenuItem onClick={() => setSort(col, "asc")}>
                          <ArrowUpIcon className="text-muted-foreground" size={16} />
                          <span>Asc</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSort(col, "desc")}>
                          <ArrowDownIcon className="text-muted-foreground" size={16} />
                          <span>Desc</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSort(col, "default")}>
                          <RotateCcwIcon className="text-muted-foreground" size={16} />
                          <span>Default</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
  );
}

