import React from "react";
import { X, Calendar, Clock, Star, Award as Trophy, Sparkles } from "lucide-react";
import { MovieDetails } from "../types";

interface MovieModalProps {
  movie: MovieDetails | null;
  onClose: () => void;
}

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  if (!movie) return null;

  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  // Quick helper to fetch specific rating if available
  const getRating = (source: string) => {
    return movie.Ratings?.find((r) => r.Source.toLowerCase() === source.toLowerCase())?.Value;
  };

  const rottenTomatoes = getRating("rotten tomatoes") || "";
  const metacritic = getRating("metacritic") || "";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-espresso/80 backdrop-blur-xs animate-fadeIn">
      {/* Modal Container */}
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-none border-4 border-brand-espresso bg-brand-beige p-6 shadow-[10px_10px_0px_0px_#1C1C1C] sm:p-8 md:p-10">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 z-10 rounded-none border-2 border-brand-espresso bg-white p-2.5 text-brand-espresso hover:bg-brand-gold hover:text-white transition-colors"
          aria-label="Close panel"
        >
          <X size={18} />
        </button>

        {/* Cinematic Grid Layout */}
        <div className="grid gap-8 md:grid-cols-[280px_1fr]">
          
          {/* Film Poster or fallback */}
          <div className="flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-none border-2 border-brand-espresso bg-brand-cream">
              {hasPoster ? (
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full object-cover rounded-none aspect-[2/3]"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full flex-col justify-center bg-brand-cream p-6 text-center">
                  <Sparkles size={32} className="mx-auto text-brand-gold mb-3" />
                  <span className="text-lg font-black uppercase text-brand-coffee">{movie.Title}</span>
                  <span className="mt-2 text-[10px] text-brand-espresso/60 uppercase tracking-widest font-black">Archival Record</span>
                </div>
              )}
            </div>

            {/* Visual ratings breakdown */}
            <div className="space-y-2.5 rounded-none border-2 border-brand-espresso bg-white p-4 shadow-[4px_4px_0px_0px_#1C1C1C]">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-espresso border-b-2 border-brand-espresso/10 pb-1.5">Ratings & Reception</h4>
              <div className="space-y-2 pt-1">
                {/* IMDb Rating */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-brand-espresso/80">IMDb</span>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="fill-brand-gold text-brand-gold" />
                    <span className="text-xs font-black text-brand-espresso">{movie.imdbRating || "N/A"}/10</span>
                  </div>
                </div>

                {/* Rotten Tomatoes */}
                {rottenTomatoes && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-brand-espresso/80">Rotten Tomatoes</span>
                    <span className="text-xs font-black text-brand-amber">{rottenTomatoes}</span>
                  </div>
                )}

                {/* Metacritic */}
                {metacritic && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-brand-espresso/80">Metascore</span>
                    <span className="bg-brand-espresso px-2 py-0.5 text-[10px] font-black text-white">{movie.Metascore}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Film Details Info Column */}
          <div className="space-y-6">
            
            {/* Header section */}
            <div className="space-y-3">
              <span className="inline-block rounded-none bg-brand-amber border-2 border-brand-espresso px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white shadow-[2px_2px_0px_0px_#1C1C1C]">
                {movie.Genre || "Genre Unclassified"}
              </span>
              
              <h2 className="text-2xl font-black uppercase tracking-tight leading-none text-brand-espresso sm:text-4xl">
                {movie.Title}
              </h2>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-wider text-brand-espresso/70">
                <div className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-brand-amber" />
                  <span>{movie.Released || movie.Year}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={13} className="text-brand-amber" />
                  <span>{movie.Runtime || "N/A"}</span>
                </div>
                <span className="border border-brand-espresso bg-white px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-brand-espresso">
                  {movie.Rated || "Unrated"}
                </span>
              </div>
            </div>

            {/* Plot section */}
            <div className="relative border-2 border-brand-espresso bg-white p-5 rounded-none shadow-[4px_4px_0px_0px_#1C1C1C]">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-brand-espresso/50 border-b border-brand-espresso/5 pb-1">Plot Outline</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-brand-espresso font-medium italic">
                "{movie.Plot || "No synopsis available for this record."}"
              </p>
            </div>

            {/* Metadata credits grid */}
            <div className="grid gap-4 border-t-2 border-brand-espresso pt-5 sm:grid-cols-2">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-espresso/45">Director</span>
                <p className="text-xs font-bold text-brand-espresso">{movie.Director || "Unknown"}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-espresso/45">Writers</span>
                <p className="text-xs font-bold text-brand-espresso">{movie.Writer || "Unknown"}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-espresso/45">Principal Cast</span>
                <p className="text-xs font-bold text-brand-espresso">{movie.Actors || "Unknown"}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-espresso/45">Box Office</span>
                <p className="text-xs font-bold text-brand-espresso">{movie.BoxOffice || "Not Disclosed"}</p>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-brand-espresso/45">
                  <Trophy size={11} className="text-brand-amber" />
                  Accolades
                </span>
                <p className="text-xs font-bold text-brand-espresso leading-snug">{movie.Awards || "No registered awards."}</p>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-espresso/45">Origin & Languages</span>
                <p className="text-xs font-bold text-brand-espresso">{movie.Language} · {movie.Country}</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
