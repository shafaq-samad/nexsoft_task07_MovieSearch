import React, { useState, useEffect } from "react";
import { Film, Sparkles, SlidersHorizontal, Info, Eye } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { Movie, MovieDetails, SearchFilters } from "./types";
import { searchMovies, getMovieDetails } from "./services/movieService";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import MovieGrid from "./components/MovieGrid";
import MovieModal from "./components/MovieModal";
import Pagination from "./components/Pagination";

const DEFAULT_QUERY = "matrix";

const SUGGESTED_QUERIES = [
  { term: "matrix", label: "The Matrix" },
  { term: "inception", label: "Inception" },
  { term: "dark", label: "The Dark Knight" },
  { term: "interstellar", label: "Interstellar" },
  { term: "spirited", label: "Spirited Away" },
  { term: "pulp", label: "Pulp Fiction" },
];

export default function App() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isFallback, setIsFallback] = useState(false);
  const [totalResults, setTotalResults] = useState(0);

  // Filters state
  const [filters, setFilters] = useState<SearchFilters>({
    genre: "",
    year: "",
    type: "",
    sortBy: "",
  });

  // Run initial search
  useEffect(() => {
    handleSearch(DEFAULT_QUERY, 1, filters);
  }, []);

  // Whenever filters change, restart search on page 1
  const handleFilterChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    handleSearch(query, 1, newFilters);
  };

  const handleResetFilters = () => {
    const reset = { genre: "", year: "", type: "", sortBy: "" };
    setFilters(reset);
    handleSearch(query, 1, reset);
  };

  const handleSearch = async (searchTerm: string, targetPage: number = 1, currentFilters = filters) => {
    const term = searchTerm.trim();
    setLoading(true);
    setError("");

    try {
      const result = await searchMovies(term, targetPage, currentFilters);
      
      if (result.error) {
        setError(result.error);
        setMovies([]);
        setTotalPages(1);
        setTotalResults(0);
      } else {
        setMovies(result.movies);
        setTotalPages(result.totalPages);
        setTotalResults(result.totalResults);
        setIsFallback(result.isFallback);
      }
      setPage(targetPage);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during search retrieval.");
      setMovies([]);
      setTotalPages(1);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectMovie = async (id: string) => {
    setLoading(true);
    try {
      const result = await getMovieDetails(id);
      setSelectedMovie(result.movie);
    } catch (err: any) {
      setError(err.message || "Could not retrieve detailed records for this title.");
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestClick = (term: string) => {
    setQuery(term);
    handleSearch(term, 1, filters);
  };

  return (
    <div className="min-h-screen bg-brand-beige px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Header Section */}
        <header className="relative overflow-hidden rounded-none border-4 border-brand-espresso bg-brand-espresso p-8 text-white shadow-[8px_8px_0px_0px_#BC4B51] sm:p-10">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-brand-beige">
                <Sparkles size={12} className="text-brand-gold animate-pulse" />
                <span>Cinematic Archival Records</span>
              </div>
              <h1 className="text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
                The Movie <span className="text-brand-gold">Index</span>
              </h1>
              <p className="max-w-xl text-xs leading-relaxed text-brand-beige/80 font-semibold uppercase tracking-wide">
                Explore beautifully preserved details, ratings, and plot summaries across a meticulous selection of cinematic history.
              </p>
            </div>

            {/* Compact Search bar on the right */}
            <div className="w-full md:w-auto shrink-0">
              <SearchBar
                value={query}
                onChange={setQuery}
                onSearch={(term) => handleSearch(term, 1, filters)}
              />
            </div>
          </div>

          {/* Solid square decoration in background */}
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 border-[12px] border-brand-gold/10 rotate-12" />
        </header>

        {/* Suggestion Tags Row */}
        <div className="flex flex-wrap items-center gap-2.5 rounded-none bg-white border-2 border-brand-espresso p-4 shadow-[4px_4px_0px_0px_#1C1C1C]">
          <span className="text-xs uppercase tracking-widest text-brand-espresso/60 font-black flex items-center gap-1.5 mr-1.5">
            <Eye size={13} className="text-brand-amber" />
            Curated Showcases:
          </span>
          {SUGGESTED_QUERIES.map((tag) => (
            <button
              key={tag.term}
              onClick={() => handleSuggestClick(tag.term)}
              className={`rounded-none border px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                query.toLowerCase() === tag.term.toLowerCase()
                  ? "bg-brand-amber border-brand-amber text-white shadow-none"
                  : "bg-brand-cream/40 border-brand-espresso/10 text-brand-espresso hover:bg-brand-cream hover:border-brand-espresso"
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>

        {/* Info notice about OMDB_API_KEY environment configuration */}
        {isFallback && (
          <div className="rounded-none border-2 border-brand-espresso bg-white p-5 shadow-[4px_4px_0px_0px_#1C1C1C] flex gap-4 items-start">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-brand-cream border-2 border-brand-espresso text-brand-amber">
              <Info size={18} />
            </div>
            <div className="space-y-1">
              <h3 className="text-xs font-black uppercase tracking-widest text-brand-espresso">
                Local Preview Collection Active
              </h3>
              <p className="text-[11px] font-semibold uppercase tracking-wide leading-relaxed text-brand-espresso/70">
                No OMDb API Key was found in the environment. We are showcasing a curated mock database that supports advanced searches, genre sorting, year filters, and full detail popups. To search across millions of titles, add your <strong>OMDB_API_KEY</strong> inside the Secrets panel.
              </p>
            </div>
          </div>
        )}

        {/* Error notification */}
        {error && (
          <div className="rounded-none border-2 border-brand-espresso bg-red-50 p-5 text-red-800 text-xs font-black uppercase tracking-wider">
            Error: {error}
          </div>
        )}

        {/* Filter bar and movie grid */}
        <div className="space-y-6">
          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          <MovieGrid
            movies={movies}
            loading={loading}
            onSelectMovie={handleSelectMovie}
          />

          {/* Pagination controls */}
          {totalPages > 1 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={(nextPage) => handleSearch(query, nextPage, filters)}
              disabled={loading}
            />
          )}
        </div>
      </div>

      {/* Cinematic Details Modal Overlay */}
      <AnimatePresence>
        {selectedMovie && (
          <MovieModal
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
