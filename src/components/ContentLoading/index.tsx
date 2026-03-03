"use client";
import { cn } from "@/src/lib";
import { LoaderIcon } from "lucide-react";

interface ContentLoadingProps {
  className?: string;
  full?: boolean;
}

export function ContentLoading({ className, full }: ContentLoadingProps) {
  return (
    <section
      data-testid="data-table-loading"
      className={cn(
        "min-h-[200px] flex flex-col items-center justify-center gap-2",
        full && "min-h-[calc(100vh-75px)]",
        className
      )}
    >
      <LoaderIcon className="animate-spin text-primary" size={50} />
      <span className="leading-none font-semibold text-center text-xl/6">
        Carregando...
      </span>
    </section>
  );
}
