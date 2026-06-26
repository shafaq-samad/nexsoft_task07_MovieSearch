import React from "react";
import { Film, Tv, Calendar } from "lucide-react";
import { Movie } from "../types";

interface MovieCardProps {
  movie: Movie;
  onSelectMovie: (id: string) => void;
}

export default function MovieCard({ movie, onSelectMovie }: MovieCardProps) {
  // Gracefully handle "N/A" or missing poster images
  const hasPoster = movie.Poster && movie.Poster !== "N/A";
  const posterUrl = hasPoster ? movie.Poster : "";

  // Select media type icon
  const isSeries = movie.Type?.toLowerCase() === "series";
  const TypeIcon = isSeries ? Tv : Film;

  return (
    <div
      onClick={() => onSelectMovie(movie.imdbID)}
      className="group relative cursor-pointer overflow-hidden rounded-none border-2 border-brand-espresso bg-white p-3 shadow-[4px_4px_0px_0px_#1C1C1C] transition-all duration-300 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_#1C1C1C]"
    >
      {/* Film Poster Wrapper */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-none bg-brand-cream/60 border-b-2 border-brand-espresso">
        {hasPoster ? (
          <img
            src={posterUrl}
            alt={movie.Title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          /* High-end typographic placeholder card */
          <div className="flex h-full w-full flex-col justify-between bg-brand-cream p-5 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-none bg-brand-espresso text-white">
              <Film size={20} />
            </div>
            <h3 className="font-bold text-[15px] uppercase tracking-tight text-brand-espresso line-clamp-4">
              {movie.Title}
            </h3>
            <div className="text-[9px] uppercase tracking-widest text-brand-espresso/60 font-black">
              Archival Record
            </div>
          </div>
        )}

        {/* Media Type Badge */}
        <div className="absolute right-0 top-0 flex items-center gap-1 bg-brand-espresso px-3 py-1 text-[10px] font-black tracking-widest uppercase text-white border-l border-b border-brand-espresso">
          <TypeIcon size={10} className="text-brand-gold" />
          {movie.Type || "Film"}
        </div>
      </div>

      {/* Film Details */}
      <div className="mt-3 px-1 pb-1 space-y-1">
        <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-brand-amber">
          <Calendar size={11} />
          <span>{movie.Year}</span>
        </div>
        
        <h3 className="text-[15px] font-black uppercase tracking-tight leading-snug text-brand-espresso line-clamp-2 group-hover:text-brand-amber transition-colors">
          {movie.Title}
        </h3>
      </div>

      {/* Elegant Hover Overlay Line */}
      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand-amber transition-all duration-300 group-hover:w-full" />
    </div>
  );
}
