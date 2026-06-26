import React, { useState } from "react";
import { SlidersHorizontal, Film, RotateCcw } from "lucide-react";
import { SearchFilters } from "../types";

interface FilterBarProps {
  filters: SearchFilters;
  onFilterChange: (filters: SearchFilters) => void;
  onReset: () => void;
}

const GENRES = [
  "Action",
  "Adventure",
  "Animation",
  "Crime",
  "Drama",
  "Family",
  "Music",
  "Romance",
  "Sci-Fi",
  "Thriller",
  "War"
];

const TYPES = [
  { value: "", label: "All Formats" },
  { value: "movie", label: "Feature Film" },
  { value: "series", label: "TV Series" },
  { value: "episode", label: "Episodes" }
];

const SORT_OPTIONS = [
  { value: "", label: "Featured" },
  { value: "rating", label: "Top Rated (IMDb)" },
  { value: "year-desc", label: "Year (Newest)" },
  { value: "year-asc", label: "Year (Oldest)" },
  { value: "title", label: "Alphabetical" }
];

export default function FilterBar({ filters, onFilterChange, onReset }: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectGenre = (genre: string) => {
    onFilterChange({
      ...filters,
      genre: filters.genre === genre ? "" : genre, // toggle
    });
  };

  const handleChangeType = (type: string) => {
    onFilterChange({ ...filters, type });
  };

  const handleChangeSort = (sortBy: string) => {
    onFilterChange({ ...filters, sortBy });
  };

  const handleChangeYear = (year: string) => {
    onFilterChange({ ...filters, year });
  };

  const activeFilterCount = 
    (filters.genre ? 1 : 0) + 
    (filters.type ? 1 : 0) + 
    (filters.year ? 1 : 0) + 
    (filters.sortBy ? 1 : 0);

  return (
    <div className="w-full space-y-4">
      {/* Filter Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-brand-espresso pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`flex items-center gap-2 border-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all rounded-none ${
              isOpen || activeFilterCount > 0
                ? "border-brand-espresso bg-brand-espresso text-white"
                : "border-brand-espresso bg-white text-brand-espresso hover:bg-brand-espresso hover:text-white"
            }`}
          >
            <SlidersHorizontal size={14} />
            Filter & Sort
            {activeFilterCount > 0 && (
              <span className="ml-1.5 inline-flex h-5 w-5 items-center justify-center bg-brand-amber text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-espresso/60 hover:text-brand-amber transition-colors"
            >
              <RotateCcw size={13} />
              Reset Filters
            </button>
          )}
        </div>

        {/* Quick horizontal category tabs (genres) */}
        <div className="hidden lg:flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
          <span className="text-xs uppercase tracking-widest text-brand-espresso/50 font-bold mr-2">Genres:</span>
          {GENRES.slice(0, 7).map((genre) => {
            const isSelected = filters.genre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => handleSelectGenre(genre)}
                className={`border px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all rounded-none ${
                  isSelected
                    ? "bg-brand-amber border-brand-amber text-white"
                    : "bg-white border-brand-espresso/20 text-brand-espresso hover:border-brand-espresso"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable granular filters */}
      {isOpen && (
        <div className="grid gap-6 border-2 border-brand-espresso bg-white p-6 sm:grid-cols-2 lg:grid-cols-4 animate-fadeIn rounded-none">
          {/* Genre Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-black uppercase tracking-widest text-brand-espresso border-b border-brand-espresso/10 pb-1">Genres</h4>
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-1">
              {GENRES.map((genre) => {
                const isSelected = filters.genre === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => handleSelectGenre(genre)}
                    className={`border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all rounded-none ${
                      isSelected
                        ? "bg-brand-espresso border-brand-espresso text-white"
                        : "bg-brand-beige border-brand-espresso/10 text-brand-espresso/80 hover:border-brand-espresso"
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Type Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-black uppercase tracking-widest text-brand-espresso border-b border-brand-espresso/10 pb-1">Media Format</h4>
            <div className="space-y-2">
              {TYPES.map((type) => {
                const isSelected = filters.type === type.value;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => handleChangeType(type.value)}
                    className={`flex w-full items-center justify-between border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all rounded-none ${
                      isSelected
                        ? "bg-brand-espresso border-brand-espresso text-white"
                        : "bg-white border-brand-espresso/15 text-brand-espresso/80 hover:border-brand-espresso"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Film size={12} className={isSelected ? "text-brand-amber" : "text-brand-espresso/45"} />
                      {type.label}
                    </span>
                    {isSelected && <span className="h-2 w-2 bg-brand-amber" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-black uppercase tracking-widest text-brand-espresso border-b border-brand-espresso/10 pb-1">Arrangement</h4>
            <div className="space-y-2">
              {SORT_OPTIONS.map((opt) => {
                const isSelected = filters.sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleChangeSort(opt.value)}
                    className={`flex w-full items-center justify-between border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all rounded-none ${
                      isSelected
                        ? "bg-brand-espresso border-brand-espresso text-white"
                        : "bg-white border-brand-espresso/15 text-brand-espresso/80 hover:border-brand-espresso"
                    }`}
                  >
                    {opt.label}
                    {isSelected && <span className="h-2 w-2 bg-brand-amber" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Year Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-black uppercase tracking-widest text-brand-espresso border-b border-brand-espresso/10 pb-1">Historical Era</h4>
            <div className="space-y-2">
              <input
                type="text"
                value={filters.year}
                onChange={(e) => handleChangeYear(e.target.value)}
                placeholder="e.g. 1999, 2021"
                className="w-full border-2 border-brand-espresso bg-white px-3 py-2 text-xs font-semibold text-brand-espresso placeholder-brand-espresso/45 focus:outline-none focus:border-brand-amber rounded-none"
              />
              <p className="text-[10px] text-brand-espresso/60 leading-normal font-medium uppercase tracking-wide">
                Type a specific four-digit year to isolate vintage editions or contemporary hits.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
