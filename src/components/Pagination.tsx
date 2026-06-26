import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  disabled: boolean;
}

export default function Pagination({ page, totalPages, onPageChange, disabled }: PaginationProps) {
  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-2 border-brand-espresso bg-white px-6 py-5 rounded-none shadow-[4px_4px_0px_0px_#1C1C1C]">
      <p className="text-xs font-black text-brand-espresso/70 uppercase tracking-widest">
        Showing Archives <span className="text-brand-espresso font-black">{page}</span> of <span className="text-brand-espresso font-black">{totalPages}</span>
      </p>

      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={!canPrev || disabled}
          className="flex items-center gap-1.5 border-2 border-brand-espresso bg-white px-5 py-2.5 text-[11px] font-black uppercase tracking-widest text-brand-espresso transition-all hover:bg-brand-espresso hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-brand-espresso rounded-none"
        >
          <ChevronLeft size={14} />
          Previous
        </button>
        
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={!canNext || disabled}
          className="flex items-center gap-1.5 border-2 border-brand-espresso bg-white px-5 py-2.5 text-[11px] font-black uppercase tracking-widest text-brand-espresso transition-all hover:bg-brand-espresso hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-brand-espresso rounded-none"
        >
          Next
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
