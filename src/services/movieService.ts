import { Movie, MovieDetails, SearchFilters } from "../types";

export interface MovieFetchResult {
  movies: Movie[];
  totalPages: number;
  totalResults: number;
  isFallback: boolean;
  error?: string;
}

export interface DetailFetchResult {
  movie: MovieDetails;
  isFallback: boolean;
}

const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function searchMovies(
  searchTerm: string,
  page: number = 1,
  filters: SearchFilters
): Promise<MovieFetchResult> {
  const params = new URLSearchParams({
    s: searchTerm,
    page: String(page),
    genre: filters.genre,
    type: filters.type,
    year: filters.year,
    sortBy: filters.sortBy,
  });

  const response = await fetch(`${API_BASE_URL}/api/movies?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch movies from server proxy.`);
  }

  const data = await response.json();
  return {
    movies: data.movies || [],
    totalPages: data.totalPages || 1,
    totalResults: data.totalResults || 0,
    isFallback: !!data.isFallback,
    error: data.error,
  };
}

export async function getMovieDetails(imdbID: string): Promise<DetailFetchResult> {
  const response = await fetch(`${API_BASE_URL}/api/movies/${imdbID}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch movie details from server proxy.`);
  }

  const data = await response.json();
  return {
    movie: data.movie,
    isFallback: !!data.isFallback,
  };
}
