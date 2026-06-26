import React from "react";
import MovieCard from "./MovieCard";
import { Movie } from "../types";
import { Film, Info } from "lucide-react";

interface MovieGridProps {
  movies: Movie[];
  loading: boolean;
  onSelectMovie: (id: string) => void;
}

export default function MovieGrid({ movies, loading, onSelectMovie }: MovieGridProps) {
  if (loading && !movies.length) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-none border-2 border-brand-espresso bg-white p-3 shadow-[4px_4px_0px_0px_#1C1C1C]"
          >
            <div className="aspect-[2/3] w-full animate-pulse rounded-none bg-brand-cream/65 border-b border-brand-espresso/10" />
            <div className="mt-4 space-y-3 px-1">
              <div className="h-3 w-1/4 animate-pulse rounded-none bg-brand-cream" />
              <div className="h-4 w-3/4 animate-pulse rounded-none bg-brand-cream" />
              <div className="h-3 w-1/2 animate-pulse rounded-none bg-brand-cream" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!movies.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-none border-2 border-brand-espresso bg-white p-12 text-center text-brand-coffee shadow-[4px_4px_0px_0px_#1C1C1C]">
        <div className="flex h-12 w-12 items-center justify-center bg-brand-cream text-brand-amber border-2 border-brand-espresso mb-4 rotate-45">
          <Film size={20} className="-rotate-45" />
        </div>
        <h3 className="text-[18px] font-black uppercase tracking-tight text-brand-espresso">
          No masterpieces located
        </h3>
        <p className="mt-2 max-w-sm text-xs leading-relaxed font-medium uppercase tracking-wide text-brand-espresso/60">
          Try expanding your search parameters, refining the filters, or seeking alternative cinematic eras.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard
          key={`${movie.imdbID}-${movie.Title}`}
          movie={movie}
          onSelectMovie={onSelectMovie}
        />
      ))}
    </div>
  );
}
