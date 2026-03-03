"use client";

import { ArchiveXIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  TableCaption,
  ContentLoading,
} from "@/src/components";
import { useQueryParams } from "@/src/hooks";
import { cn } from "@/src/lib";
import { IPagination } from "@/src/types";

export interface DataTableColumnsProps<T = any> {
  id: string;
  title: string;
  className?: string;
  render?: (value: any, row: T & { id: number }) => React.ReactNode;
}

export interface DataTableProps<T = any> {
  rows: Array<T & { id: number }>;
  columns: DataTableColumnsProps<T & { id: number }>[];
  pagination?: IPagination;
  loading?: boolean;
  emptyDescription?: string;
}

export function DataTable<T>({
  rows = [],
  columns = [],
  pagination,
  loading,
  emptyDescription = "Nenhum resultado encontrado...",
}: DataTableProps<T>) {
  const { searchParams, getPathnameWithParams, setQueryParams } =
    useQueryParams();

  if (loading) return <ContentLoading />;

  return (
    <section className="w-full flex flex-col items-start">
      <div className="w-full rounded-md border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map(({ id, title, ...props }) => (
                <TableHead
                  key={`cell-header-${id}`}
                  className={cn(
                    "bg-[#d0dbe7] color-[#383838]",
                    props?.className
                  )}
                >
                  {title}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row: any) => (
              <TableRow
                key={`row-${row.id}`}
                data-testid={`data-table-row-${row.id}`}
              >
                {columns?.map((column) => {
                  return (
                    <TableCell
                      key={`cell-body-${row.id}-${column?.id}`}
                      className={cn("text-[#718096]", column?.className)}
                    >
                      {column?.render
                        ? column.render(row?.[column?.id], row)
                        : row?.[column?.id]}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
          {!loading && rows?.length === 0 && (
            <TableCaption>
              <div className="w-full pt-4 pb-8 px-5 flex flex-col justify-center items-center gap-3">
                <ArchiveXIcon size={100} />
                <p className="font-semibold text-xl">{emptyDescription}</p>
              </div>
            </TableCaption>
          )}
        </Table>
      </div>

      {pagination && (
        <footer className="w-full mt-3 flex flex-row items-center justify-between">
          <Pagination className="justify-start">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  disabled={pagination.page <= 1}
                  href={getPathnameWithParams([
                    { name: "page", value: (pagination.page - 1)?.toString() },
                  ])}
                />
              </PaginationItem>
              {pagination.page > 1 && (
                <PaginationItem>
                  <PaginationLink
                    href={getPathnameWithParams([{ name: "page", value: "1" }])}
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
              )}
              {pagination.page - 1 > 1 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              <PaginationItem>
                <PaginationLink href="#" isActive>
                  {pagination.page}
                </PaginationLink>
              </PaginationItem>

              {pagination.totalPage - pagination.page > 1 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}
              {pagination.page !== pagination.totalPage && (
                <PaginationItem>
                  <PaginationLink
                    href={getPathnameWithParams([
                      { name: "page", value: pagination.totalPage?.toString() },
                    ])}
                  >
                    {pagination.totalPage}
                  </PaginationLink>
                </PaginationItem>
              )}

              <PaginationItem>
                <PaginationNext
                  disabled={pagination.page >= pagination.totalPage}
                  href={getPathnameWithParams([
                    { name: "page", value: (pagination.page + 1)?.toString() },
                  ])}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>

          <div>
            <Select
              defaultValue={searchParams?.get("itemsPerPage") ?? "10"}
              onValueChange={(value) => {
                setQueryParams([
                  {
                    name: "itemsPerPage",
                    value,
                  },
                  {
                    name: "page",
                    value: "1",
                  },
                ]);
              }}
            >
              <SelectTrigger
                data-testid="data-table-per-page-select"
                size="small"
                className="w-[100px]"
              >
                <SelectValue placeholder="Items por página" />
              </SelectTrigger>
              <SelectContent>
                {["10", "20", "50"].map((item) => (
                  <SelectItem
                    key={item}
                    value={item}
                    data-testid={`data-table-per-page-option-${item}`}
                  >
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </footer>
      )}
    </section>
  );
}
