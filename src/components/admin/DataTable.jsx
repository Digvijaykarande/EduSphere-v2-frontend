"use client";

import { Inbox } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import Pagination from "./Pagination";

/**
 * Generic table used by every admin list.
 * columns: [{ key, header, cell?: (row) => node, className?, hideOn?: "md" | "lg" }]
 */
export default function DataTable({
  columns,
  rows = [],
  loading = false,
  error = null,
  emptyText = "Nothing here yet.",
  emptyIcon: EmptyIcon = Inbox,
  onRowClick,
  rowKey = (r) => r._id || r.slug,
  pagination, // { page, totalPages, total, limit, onPage }
}) {
  const hide = (c) =>
    c.hideOn === "md" ? "hidden md:table-cell" : c.hideOn === "lg" ? "hidden lg:table-cell" : "";

  return (
    <div className="report-card shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50/70 dark:bg-slate-900/60 hover:bg-slate-50/70">
            {columns.map((c) => (
              <TableHead
                key={c.key}
                className={cn(
                  "px-4 h-11 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400",
                  hide(c),
                  c.className
                )}
              >
                {c.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading && rows.length === 0
            ? Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  {columns.map((c) => (
                    <TableCell key={c.key} className={cn("px-4 py-3.5", hide(c))}>
                      <Skeleton className="h-4 w-full max-w-[160px]" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : rows.map((row) => (
                <TableRow
                  key={rowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(onRowClick && "cursor-pointer", loading && "opacity-60")}
                >
                  {columns.map((c) => (
                    <TableCell key={c.key} className={cn("px-4 py-3.5 text-sm", hide(c), c.className)}>
                      {c.cell ? c.cell(row) : row[c.key] ?? "—"}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
        </TableBody>
      </Table>

      {error ? (
        <p className="px-4 py-10 text-center text-sm text-rose-600 dark:text-rose-400">{error}</p>
      ) : !loading && rows.length === 0 ? (
        <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
            <EmptyIcon size={20} />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{emptyText}</p>
        </div>
      ) : null}

      {pagination ? <Pagination {...pagination} /> : null}
    </div>
  );
}
